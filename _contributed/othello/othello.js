import {AchievementSet, define as $} from '@cruncheevos/core';

const set = new AchievementSet({gameId: 5257, title: 'Othello'});

const gameState = 0xcc62; // 2 = game started from the main menu
const blackPlayer = 0xcc65; // 0-3 = COM 1-4, 4 = human
const whitePlayer = 0xcc66;
const printSource = 0xcb08; // 16-bit BE, text source of the last print request
const board = 0xcce8; // 64 bytes, row * 8 + column
const whoIsMoving = 0xcd70; // 0 = nobody (game over, result screen)
const timeOut = 0xcd71;
const result = 0xcd81;
const moveCount = 0xce1c;
const movePlayers = 0xce9d; // 60 bytes, player of each move

const STATE_NEW_GAME = 2;
const STATE_EDIT = 6;
const HUMAN = 4;
const COM4 = 3;
const RESULT_TEXT = 0xcd82; // Result screen prints the counts
const DRAW = 5;
const corners = [board, board + 7, board + 56, board + 63];

const sides = {
  black: {player: blackPlayer, opponent: whitePlayer, disc: 1, moveId: 0, win: 1},
  white: {player: whitePlayer, opponent: blackPlayer, disc: 2, moveId: 1, win: 9},
};

// Game started from the main menu, in-game menu (EDIT, player change) not used since
const newGame = () => [['', 'Mem', '8bit', gameState, '=', 'Value', '', STATE_NEW_GAME]];

const humanVsCom = (side) => [
  ['', 'Mem', '8bit', side.player,   '=',  'Value', '', HUMAN],
  ['', 'Mem', '8bit', side.opponent, '<=', 'Value', '', COM4],
];

// Result screen shows up after the count
const resultShown = () => [
  ['', 'Delta', '16bitBE', printSource, '!=', 'Value', '', RESULT_TEXT],
  ['', 'Mem',   '16bitBE', printSource, '=',  'Value', '', RESULT_TEXT],
];

const winVersus = (side, com) => [
  ...newGame(),
  ['', 'Mem', '8bit', side.player,   '=', 'Value', '', HUMAN],
  ['', 'Mem', '8bit', side.opponent, '=', 'Value', '', com],
  ...resultShown(),
  ['', 'Mem', '8bit', result, '=', 'Value', '', side.win],
];

// After the count, black discs fill the board from cell 0 and white discs from cell 63
const supremacy = (side) => [
  ...humanVsCom(side),
  ['', 'Mem', '8bit', side === sides.black ? board + 47 : board + 16, '=', 'Value', '', side.disc],
];

const allCorners = (side) => [
  ...humanVsCom(side),
  ...corners.map((corner, i) => [i < corners.length - 1 ? 'OrNext' : '', 'Delta', '8bit', corner, '!=', 'Value', '', side.disc]),
  ...corners.map((corner) => ['', 'Mem', '8bit', corner, '=', 'Value', '', side.disc]),
];

// Last two moves were both by the human, so the COM had to pass
const twoMovesInARow = (side) => [
  ...humanVsCom(side),
  ['',           'Delta', '8bit', moveCount,       '<',  'Mem',   '8bit', moveCount],
  ['',           'Mem',   '8bit', moveCount,       '>=', 'Value', '',     2],
  ['AddAddress', 'Mem',   '8bit', moveCount],
  ['',           'Mem',   '8bit', movePlayers - 1, '=',  'Value', '',     side.moveId],
  ['AddAddress', 'Mem',   '8bit', moveCount],
  ['',           'Mem',   '8bit', movePlayers - 2, '=',  'Value', '',     side.moveId],
];

const boardWords = Array.from({length: 16}, (_, i) => board + (i * 4));


/* ----------------------------- */


set.addAchievement({
  id: 32791,
  badge: '33549',
  title: 'Just a Draw',
  description: 'Draw a game against any COM without opening the in-game menu',
  points: 2,
  conditions: {
    core: $(
      ...newGame(),
      ...resultShown(),
      ['', 'Mem', '8bit', result, '=', 'Value', '', DRAW],
    ),
    alt1: $(...humanVsCom(sides.black)),
    alt2: $(...humanVsCom(sides.white)),
  },
});

set.addAchievement({
  id: 32792,
  badge: '33550',
  title: 'Supremacy',
  description: 'Win versus any COM with minimum 75% of the board without opening the in-game menu',
  points: 5,
  conditions: {
    core: $(
      ...newGame(),
      ...resultShown(),
      // Time-out wins are 64:0 without counting the board
      ['', 'Mem', '8bit', timeOut, '=', 'Value', '', 0],
    ),
    alt1: $(...supremacy(sides.black)),
    alt2: $(...supremacy(sides.white)),
  },
});

set.addAchievement({
  id: 32793,
  badge: '33638',
  title: 'Corner Master',
  description: 'Get every corner in a game versus any COM without opening the in-game menu',
  points: 5,
  conditions: {
    core: $(
      ...newGame(),
      // Excludes the result screen, where Select restores an old board after a time-out
      ['', 'Mem', '8bit', whoIsMoving, '!=', 'Value', '', 0],
    ),
    alt1: $(...allCorners(sides.black)),
    alt2: $(...allCorners(sides.white)),
  },
});

set.addAchievement({
  id: 32840,
  badge: '33552',
  title: 'Cheater',
  description: 'Use the EDIT menu to change the board',
  points: 1,
  conditions: $(
    ['', 'Delta', '8bit', gameState, '=', 'Value', '', STATE_EDIT],
    ['', 'Mem',   '8bit', gameState, '=', 'Value', '', STATE_EDIT],
    ...boardWords.map((word, i) => [i < boardWords.length - 1 ? 'OrNext' : '', 'Delta', '32bit', word, '!=', 'Mem', '32bit', word]),
  ),
});

set.addAchievement({
  id: 32841,
  badge: '33612',
  title: 'Pass!!',
  description: 'Get 2 turns in a row against any COM without opening the in-game menu',
  points: 1,
  conditions: {
    core: $(...newGame()),
    alt1: $(...twoMovesInARow(sides.black)),
    alt2: $(...twoMovesInARow(sides.white)),
  },
});

const levels = [
  {com: 0, title: 'Beginner', ids: [33120, 33121], badges: ['33545', '33839'], points: 5},
  {com: 1, title: 'Intermediate', ids: [33122, 33123], badges: ['33546', '33840'], points: 5},
  {com: 2, title: 'Expert', ids: [33124, 33125], badges: ['33547', '33841'], points: 5},
  {com: 3, title: 'Master', ids: [33126, 33127], badges: ['33548', '33842'], points: 10},
];

for (const level of levels) {
  for (const [i, color] of ['black', 'white'].entries()) {
    set.addAchievement({
      id: level.ids[i],
      badge: level.badges[i],
      title: `${level.title} (${color === 'black' ? 'Black' : 'White'})`,
      description: `Play with ${color} discs and win versus COM${level.com + 1} without opening the in-game menu`,
      points: level.points,
      type: 'progression',
      conditions: $(...winVersus(sides[color], level.com)),
    });
  }
}

export default set;
