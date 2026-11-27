"""Convert RALibretro Game Boy save states (Gambatte core) to BizHawk save states (Gambatte core).

BizHawk's own libgambatte.dll does the actual conversion: it loads the libretro state (the old labeled
Gambatte format) and writes it out again in BizHawk's binary format. A BizHawk state of the same game is
used as reference for the BizHawk-only parts of the file (version, sync settings).

Usage (Python 3.14+, or older Python with `pip install zstandard`; Pillow optional for the screenshot):
  python scripts/ralibretro-to-bizhawk.py ^
    --rom "C:/RA/Sets/Spirou/Spirou (Europe) (En,Fr,De,Es) (SGB Enhanced).gb" ^
    --reference C:/RA/Sets/Spirou/Saves-bizhawk/1streets_b_heart.State ^
    --bizhawk C:/RA/Emus/BizHawk-2.11.1-win-x64 ^
    C:/RA/Sets/Spirou/Saves C:/RA/Sets/Spirou/Saves-bizhawk

Input can be a single .state file or a folder (subfolders are kept). Existing output files are skipped
unless --overwrite is given. Achievement progress (RA's ACHV section / BizHawk's .rap file) is not converted.
"""
import argparse
import ctypes
import io
import os
import struct
import sys
import zipfile
from pathlib import Path

try:
    from compression import zstd
except ImportError:
    import zstandard

    class zstd:  # noqa: N801
        compress = staticmethod(lambda d: zstandard.ZstdCompressor().compress(d))
        decompress = staticmethod(lambda d: zstandard.ZstdDecompressor().decompressobj().decompress(d))

CGB_MODE, SGB_MODE = 1, 8
TRAILER = struct.Struct('<?iiIQ??')  # IsLagFrame, LagCount, Frame, frameOverflow, cycleCount, IsCgb, IsSgb


def ra_sections(data):
    """Split a RALibretro .state file into its sections (MEM = core state, SCRN = PNG screenshot)."""
    if data[:8] != b'RASTATE\x01':
        raise ValueError('not a RALibretro state')
    pos, sections = 8, {}
    while pos < len(data):
        tag, size = data[pos:pos + 4], struct.unpack('<I', data[pos + 4:pos + 8])[0]
        sections[tag] = data[pos + 8:pos + 8 + size]
        pos += 8 + ((size + 7) & ~7)
    return sections


class Gambatte:
    def __init__(self, bizhawk_dir, rom, flags):
        dll_dir = Path(bizhawk_dir) / 'dll'
        os.add_dll_directory(str(dll_dir))
        self.lib = lib = ctypes.CDLL(str(dll_dir / 'libgambatte.dll'))
        lib.gambatte_create.restype = ctypes.c_void_p
        lib.gambatte_loadstate.restype = ctypes.c_bool
        self.gb = ctypes.c_void_p(lib.gambatte_create())
        bios = Path(bizhawk_dir) / 'Firmware' / ('cgb_boot.bin' if flags & CGB_MODE else 'dmg_rom.bin')
        if bios.exists():
            data = bios.read_bytes()
            lib.gambatte_loadbiosbuf(self.gb, data, len(data))
        if lib.gambatte_loadbuf(self.gb, rom, len(rom), flags) != 0:
            raise RuntimeError('libgambatte could not load the ROM')
        self.flags = flags

    def convert(self, libretro_state):
        """Old labeled Gambatte state (libretro) -> BizHawk binary Gambatte state."""
        if libretro_state[:2] != b'\x00\x01':
            raise ValueError('MEM section is not a Gambatte state (other core?)')
        # Same labeled format, only the header changed: 0xff, format version 2, load mode
        state = b'\xff\x02' + bytes([self.flags & (CGB_MODE | SGB_MODE)]) + libretro_state[2:]
        if not self.lib.gambatte_loadstate(self.gb, state, len(state)):
            raise RuntimeError('libgambatte rejected the state (wrong ROM or console mode?)')
        size = self.lib.gambatte_newstatelen(self.gb)
        buf = ctypes.create_string_buffer(size)
        if not self.lib.gambatte_newstatesave(self.gb, buf, size):
            raise RuntimeError('libgambatte could not save the state')
        return buf.raw


def framebuffer_bmp(png, header):
    """BizHawk framebuffer lump: 160x144 32-bit BMP (bottom-up BGRA), from RA's PNG screenshot."""
    try:
        from PIL import Image
    except ImportError:
        return None
    img = Image.open(io.BytesIO(png)).convert('RGB').resize((160, 144))
    rows = [img.crop((0, y, 160, y + 1)).tobytes() for y in range(143, -1, -1)]
    pixels = bytearray()
    for row in rows:
        for i in range(0, len(row), 3):
            r, g, b = row[i:i + 3]
            pixels += bytes((b, g, r, 255))
    return header + bytes(pixels)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('input', type=Path, help='RALibretro .state file or folder')
    ap.add_argument('output', type=Path, help='output folder for the BizHawk .State files')
    ap.add_argument('--rom', type=Path, required=True)
    ap.add_argument('--reference', type=Path, required=True, help='any BizHawk Gambatte state of the same game')
    ap.add_argument('--bizhawk', type=Path, required=True, help='BizHawk folder (with dll/libgambatte.dll)')
    ap.add_argument('--overwrite', action='store_true')
    args = ap.parse_args()

    with zipfile.ZipFile(args.reference) as ref:
        lumps = {n: ref.read(n) for n in ref.namelist()}
    ref_core = zstd.decompress(lumps['Core.bin.zst'])
    ref_len = struct.unpack('<i', ref_core[:4])[0]
    _, _, _, _, _, is_cgb, is_sgb = TRAILER.unpack(ref_core[4 + ref_len:])
    if is_cgb or is_sgb:
        sys.exit('Reference state is in CGB/SGB mode, RALibretro states are converted for plain GB (DMG) mode only')
    emu = Gambatte(args.bizhawk, args.rom.read_bytes(), 0)

    files = [args.input] if args.input.is_file() else sorted(args.input.rglob('*.state'))
    base = args.input.parent if args.input.is_file() else args.input
    ok = 0
    for src in files:
        dst = (args.output / src.relative_to(base)).with_suffix('.State')
        if dst.exists() and not args.overwrite:
            print(f'skip (exists)  {dst}')
            continue
        try:
            sections = ra_sections(src.read_bytes())
            blob = emu.convert(sections[b'MEM '])
        except (ValueError, RuntimeError, KeyError) as e:
            print(f'FAILED  {src}: {e}')
            continue
        if len(blob) != ref_len:
            print(f'FAILED  {src}: state size {len(blob)} differs from the reference ({ref_len}), other BizHawk version?')
            continue
        core = struct.pack('<i', len(blob)) + blob + TRAILER.pack(False, 0, 0, 0, 0, False, False)
        out = {
            'BizState 1.0': lumps['BizState 1.0'],
            'BizVersion.txt': lumps['BizVersion.txt'],
            'Core.bin.zst': zstd.compress(core),
            'SyncSettings.json': lumps['SyncSettings.json'],
        }
        if b'SCRN' in sections and 'Framebuffer.bmp' in lumps:
            bmp = framebuffer_bmp(sections[b'SCRN'], lumps['Framebuffer.bmp'][:54])
            if bmp:
                out['Framebuffer.bmp'] = bmp
        dst.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as z:
            for name in ['BizState 1.0', 'BizVersion.txt', 'Core.bin.zst', 'Framebuffer.bmp', 'SyncSettings.json']:
                if name in out:
                    z.writestr(name, out[name])
        ok += 1
        print(f'ok  {dst}')
    print(f'{ok} of {len(files)} converted')


if __name__ == '__main__':
    main()
