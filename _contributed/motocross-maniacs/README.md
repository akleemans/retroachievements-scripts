Motocross Maniacs
=================

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\1395-Notes.json _contributed/motocross-maniacs/1395-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\1395-Rich.txt motocross-maniacs/1395-Rich.txt
```
* Run tests:
```bash
npx vitest run motocross-maniacs
```
* Lint:
```bash
npx eslint _contributed/motocross-maniacs/motocross-maniacs.js --fix
npx eslint _contributed/motocross-maniacs/motocross-maniacs.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js
```
* Save to local:
```bash
npx cruncheevos save _contributed/motocross-maniacs/motocross-maniacs.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init _contributed/motocross-maniacs
node ../cruncheevos-playtest/bin/cli.js sync _contributed/motocross-maniacs
node ../cruncheevos-playtest/bin/cli.js viewer _contributed/motocross-maniacs
```

Import
```
npx cruncheevos generate 1395 _contributed/motocross-maniacs/motocross-maniacs.js
```