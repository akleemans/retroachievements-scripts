TaleSpin
========

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\2577-Notes.json _contributed/talespin/2577-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\2577-Rich.txt _contributed/talespin/2577-Rich.txt
```
* Run tests:
```bash
npx vitest run talespin
```
* Lint:
```bash
npx eslint _contributed/talespin/talespin.js --fix
npx eslint _contributed/talespin/talespin.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js _contributed/talespin/talespin.js
```
* Save to local:
```bash
npx cruncheevos save _contributed/talespin/talespin.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init _contributed/talespin
node ../cruncheevos-playtest/bin/cli.js sync _contributed/talespin
node ../cruncheevos-playtest/bin/cli.js viewer _contributed/talespin
```

Import
```
npx cruncheevos generate 2577 _contributed/talespin/talespin.js
```
