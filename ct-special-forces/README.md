CT Special Forces
=================

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\7204-Notes.json ct-special-forces/7204-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\7204-Rich.txt ct-special-forces/7204-Rich.txt
```
* Run tests:
```bash
npx vitest run ct-special-forces
```
* Lint:
```bash
npx eslint ct-special-forces/ct-special-forces.js --fix
npx eslint ct-special-forces/ct-special-forces.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js
```
* Save to local:
```bash
npx cruncheevos save ct-special-forces/ct-special-forces.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init ct-special-forces
node ../cruncheevos-playtest/bin/cli.js sync ct-special-forces
node ../cruncheevos-playtest/bin/cli.js viewer ct-special-forces
```