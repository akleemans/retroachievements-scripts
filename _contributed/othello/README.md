Othello
=======

* Copy Code notes (format afterward):
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\5257-Notes.json _contributed/othello/5257-Notes.json
```
* Copy Rich Presence:
```bash
cp C:\RA\Emus\BizHawk-2.11.1-win-x64\RACache\Data\5257-Rich.txt _contributed/othello/5257-Rich.txt
```
* Run tests:
```bash
npx vitest run othello
```
* Lint:
```bash
npx eslint _contributed/othello/othello.js --fix
npx eslint _contributed/othello/othello.test.js --fix
```
* Format:
```bash
node scripts/align-conditions.js _contributed/othello/othello.js
```
* Save to local:
```bash
npx cruncheevos save _contributed/othello/othello.js
```

Testing
```
node ../cruncheevos-playtest/bin/cli.js init _contributed/othello
node ../cruncheevos-playtest/bin/cli.js sync _contributed/othello
node ../cruncheevos-playtest/bin/cli.js viewer _contributed/othello
```

Import
```
npx cruncheevos generate 5257 _contributed/othello/othello.js
```

Refactoring:
- Updated code notes (added game states, added sizes + values to existing notes, improved accuracy+writing)
- Rewrite achievements using proper game state variables instead of music/sprite/stack variables
- Improved titles, descriptions (casing, brackets)
- Improve RP: Added conditionals for menu screens, added replay mode, added move count on normal RP display
