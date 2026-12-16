Tintin: Prisoners of the Sun
============================

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\7884-Notes.json tintin-prisoners/7884-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\7884-Rich.txt tintin-prisoners/7884-Rich.txt
```
* Run tests:
```bash
npx vitest run tintin-prisoners
```
* Lint:
```bash
npx eslint tintin-prisoners/tintin-prisoners.js --fix
npx eslint tintin-prisoners/tintin-prisoners.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js
```
* Save to local:
```bash
npx cruncheevos save tintin-prisoners/tintin-prisoners.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init tintin-prisoners
node ../cruncheevos-playtest/bin/cli.js sync tintin-prisoners
node ../cruncheevos-playtest/bin/cli.js viewer tintin-prisoners
```