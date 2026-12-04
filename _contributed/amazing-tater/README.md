A-Mazing Tater
==============

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\4689-Notes.json _contributed/amazing-tater/4689-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\4689-Rich.txt _contributed/amazing-tater/4689-Rich.txt
```
* Run tests:
```bash
npx vitest run amazing-tater
```
* Lint:
```bash
npx eslint _contributed/amazing-tater/amazing-tater.js --fix
npx eslint _contributed/amazing-tater/amazing-tater.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js _contributed/amazing-tater/amazing-tater.js
```
* Save to local:
```bash
npx cruncheevos save _contributed/amazing-tater/amazing-tater.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init _contributed/amazing-tater
node ../cruncheevos-playtest/bin/cli.js sync _contributed/amazing-tater
node ../cruncheevos-playtest/bin/cli.js viewer _contributed/amazing-tater
```

Import
```
npx cruncheevos generate 4689 _contributed/amazing-tater/amazing-tater.js
```
