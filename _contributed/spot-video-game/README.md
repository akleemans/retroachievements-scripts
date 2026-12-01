Spot: The Video Game
====================

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\730-Notes.json _contributed/spot-video-game/730-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\730-Rich.txt spot-video-game/730-Rich.txt
```
* Run tests:
```bash
npx vitest run spot-video-game
```
* Lint:
```bash
npx eslint _contributed/spot-video-game/spot-video-game.js --fix
npx eslint _contributed/spot-video-game/spot-video-game.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js
```
* Save to local:
```bash
npx cruncheevos save _contributed/spot-video-game/spot-video-game.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init _contributed/spot-video-game
node ../cruncheevos-playtest/bin/cli.js sync _contributed/spot-video-game
node ../cruncheevos-playtest/bin/cli.js viewer _contributed/spot-video-game
```

Import
```
npx cruncheevos generate 730 _contributed/spot-video-game/spot-video-game.js
```