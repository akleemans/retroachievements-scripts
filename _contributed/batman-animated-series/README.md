Batman: The Animated Series
===========================

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\2567-Notes.json _contributed/batman-animated-series/2567-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\2567-Rich.txt _contributed/batman-animated-series/2567-Rich.txt
```
* Run tests:
```bash
npx vitest run batman-animated-series
```
* Lint:
```bash
npx eslint _contributed/batman-animated-series/batman-animated-series.js --fix
npx eslint _contributed/batman-animated-series/batman-animated-series.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js _contributed/batman-animated-series/batman-animated-series.js
```
* Save to local:
```bash
npx cruncheevos save _contributed/batman-animated-series/batman-animated-series.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init _contributed/batman-animated-series
node ../cruncheevos-playtest/bin/cli.js sync _contributed/batman-animated-series
node ../cruncheevos-playtest/bin/cli.js viewer _contributed/batman-animated-series
```

Import
```bash
npx cruncheevos generate 2567 _contributed/batman-animated-series/batman-animated-series.js
```
