Trax
====

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\6514-Notes.json _contributed/trax/6514-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\6514-Rich.txt _contributed/trax/6514-Rich.txt
```
* Run tests:
```bash
npx vitest run trax
```
* Lint:
```bash
npx eslint _contributed/trax/trax.js --fix
npx eslint _contributed/trax/trax.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js _contributed/trax/trax.js
```
* Save to local:
```bash
npx cruncheevos save _contributed/trax/trax.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init _contributed/trax
node ../cruncheevos-playtest/bin/cli.js sync _contributed/trax
node ../cruncheevos-playtest/bin/cli.js viewer _contributed/trax
```

Import
```bash
npx cruncheevos generate 6514 _contributed/trax/trax.js
```
