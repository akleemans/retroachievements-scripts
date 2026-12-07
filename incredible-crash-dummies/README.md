The Incredible Crash Dummies
============================

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\2462-Notes.json incredible-crash-dummies/2462-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\2462-Rich.txt incredible-crash-dummies/2462-Rich.txt
```
* Run tests:
```bash
npx vitest run incredible-crash-dummies
```
* Lint:
```bash
npx eslint incredible-crash-dummies/incredible-crash-dummies.js --fix
npx eslint incredible-crash-dummies/incredible-crash-dummies.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js incredible-crash-dummies/incredible-crash-dummies.js
```
* Save to local:
```bash
npx cruncheevos save incredible-crash-dummies/incredible-crash-dummies.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init incredible-crash-dummies
node ../cruncheevos-playtest/bin/cli.js sync incredible-crash-dummies
node ../cruncheevos-playtest/bin/cli.js viewer incredible-crash-dummies
```

Import
```bash
npx cruncheevos generate 2462 incredible-crash-dummies/incredible-crash-dummies.js --include-unofficial
```
