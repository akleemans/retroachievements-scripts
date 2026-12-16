Asterix & Obelix
================

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\7714-Notes.json asterix-obelix/7714-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\7714-Rich.txt asterix-obelix/7714-Rich.txt
```
* Run tests:
```bash
npx vitest run asterix-obelix
```
* Lint:
```bash
npx eslint asterix-obelix/asterix-obelix.js --fix
npx eslint asterix-obelix/asterix-obelix.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js
```
* Save to local:
```bash
npx cruncheevos save asterix-obelix/asterix-obelix.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init asterix-obelix
node ../cruncheevos-playtest/bin/cli.js sync asterix-obelix
node ../cruncheevos-playtest/bin/cli.js viewer asterix-obelix
```