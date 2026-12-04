Spot: The Cool Adventure
========================

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\6319-Notes.json _contributed/spot-cool-adventure/6319-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\6319-Rich.txt _contributed/spot-cool-adventure/6319-Rich.txt
```
* Run tests:
```bash
npx vitest run spot-cool-adventure
```
* Lint:
```bash
npx eslint _contributed/spot-cool-adventure/spot-cool-adventure.js --fix
npx eslint _contributed/spot-cool-adventure/spot-cool-adventure.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js _contributed/spot-cool-adventure/spot-cool-adventure.js
```
* Save to local:
```bash
npx cruncheevos save _contributed/spot-cool-adventure/spot-cool-adventure.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init _contributed/spot-cool-adventure
node ../cruncheevos-playtest/bin/cli.js sync _contributed/spot-cool-adventure
node ../cruncheevos-playtest/bin/cli.js viewer _contributed/spot-cool-adventure
```

Import
```bash
npx cruncheevos generate 6319 _contributed/spot-cool-adventure/spot-cool-adventure.js
```
