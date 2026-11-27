Spirou
======

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\36563-Notes.json spirou/36563-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\36563-Rich.txt spirou/36563-Rich.txt
```
* Run tests:
```bash
npx vitest run spirou
```
* Lint:
```bash
npx eslint spirou/spirou.js --fix
npx eslint spirou/spirou.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js
```
* Save to local:
```bash
npx cruncheevos save spirou/spirou.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init spirou
node ../cruncheevos-playtest/bin/cli.js sync spirou
node ../cruncheevos-playtest/bin/cli.js viewer spirou
```