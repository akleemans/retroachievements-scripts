import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 4689, title: 'A-Mazing Tater'});

const gameMode = 0xc131;
const charactersOnFloor = 0xc2ad;
const timerRunning = 0xc2d4;
const timer = 0xc2d5;
const practiceFloorsLeft = 0xc2d8;
const practiceFloorsSetting = 0xd387;
const level = 0xd385;
const floor = 0xd386;
const floorsCleared = 0xd3a8;

const puzzleMode = 0x00;
const practiceMode = 0x01;
const actionMode = 0x03;

// Level 0xd385 in Beginner and Action modes
const beginner = 0x00;
const megaPicnic = 0x01;
const puzzleForest = 0x02;

// Timer 0xc2d5 read as 24-bit BE: minutes (BCD), seconds (BCD), frames
const underFiveMinutes = ['', 'Mem', '24bitBE', timer, '<', 'Value', '', 0x050000];

// The last character leaving stops the timer in the same frame; a floor setup clears the
// characters with the timer still running (after a quit) or long stopped (after Practice mode)
const clearPuzzleFloor = (lvl, fl) => $(
  ['', 'Mem',   '8bit', gameMode,          '=',  'Value', '', puzzleMode],
  ['', 'Mem',   '8bit', level,             '=',  'Value', '', lvl - 1],
  ['', 'Mem',   '8bit', floor,             '=',  'Value', '', fl - 1],
  ['', 'Delta', '8bit', timerRunning,      '!=', 'Value', '', 0],
  ['', 'Mem',   '8bit', timerRunning,      '=',  'Value', '', 0],
  ['', 'Delta', '8bit', charactersOnFloor, '!=', 'Value', '', 0],
  ['', 'Mem',   '8bit', charactersOnFloor, '=',  'Value', '', 0],
);

// The floor counter is set to 0 when a Beginner or Action game starts
const clearFloorsInOneGame = (world, count) => $(
  ['MeasuredIf', 'Mem',   '8bit', gameMode,      '=', 'Value', '', actionMode],
  ['MeasuredIf', 'Mem',   '8bit', level,         '=', 'Value', '', world],
  ['',           'Delta', '8bit', floorsCleared, '=', 'Value', '', count - 1],
  ['Measured',   'Mem',   '8bit', floorsCleared, '=', 'Value', '', count],
);

// Floors left counts down once per floor, but a new game also sets it to the floors setting
// (which can be lower than before); the timer only restarts 90 frames later
const clearPracticeFloors = (count, ...extra) => $(
  ['MeasuredIf', 'Mem',   '8bit',    gameMode,           '=',  'Value', '',        practiceMode],
  ['ResetIf',    'Delta', '24bitBE', timer,              '>',  'Mem',   '24bitBE', timer],
  ['AndNext',    'Delta', '8bit',    practiceFloorsLeft, '>',  'Mem',   '8bit',    practiceFloorsLeft],
  ['Measured',   'Mem',   '8bit',    practiceFloorsLeft, '!=', 'Mem',   '8bit',    practiceFloorsSetting, count],
  ...extra,
);

set.addAchievement({
  id: 163136,
  badge: '183462',
  title: 'Beginner Mode? What\'s That?',
  description: 'Clear 10 floors in a single game of Beginner mode',
  points: 5,
  conditions: clearFloorsInOneGame(beginner, 10),
});

set.addAchievement({
  id: 162935,
  badge: '183295',
  title: 'The Journey Begins Again!',
  description: 'Clear Floor 1 on Level 1',
  points: 1,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 1),
});

set.addAchievement({
  id: 162939,
  badge: '183305',
  title: 'Three Cubes',
  description: 'Clear Floor 2 on Level 1',
  points: 1,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 2),
});

set.addAchievement({
  id: 162940,
  badge: '183306',
  title: 'Fidget Spinner',
  description: 'Clear Floor 3 on Level 1',
  points: 1,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 3),
});

set.addAchievement({
  id: 162942,
  badge: '183307',
  title: 'Here We Go Again!',
  description: 'Clear Floor 4 on Level 1',
  points: 2,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 4),
});

set.addAchievement({
  id: 162931,
  badge: '183290',
  title: 'Baby Steps',
  description: 'Clear Floor 5 on Level 1',
  points: 2,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 5),
});

set.addAchievement({
  id: 162943,
  badge: '183308',
  title: 'That Reminds Me of Chopsticks',
  description: 'Clear Floor 6 on Level 1',
  points: 2,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 6),
});

set.addAchievement({
  id: 162944,
  badge: '183319',
  title: 'This Is a Breeze',
  description: 'Clear Floor 7 on Level 1',
  points: 3,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 7),
});

set.addAchievement({
  id: 162945,
  badge: '183309',
  title: 'Sweet Potato!',
  description: 'Clear Floor 8 on Level 1',
  points: 3,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 8),
});

set.addAchievement({
  id: 162941,
  badge: '183306',
  title: 'Fidget Spinner Collection',
  description: 'Clear Floor 9 on Level 1',
  points: 3,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 9),
});

set.addAchievement({
  id: 162927,
  badge: '185017',
  title: 'Level 1 Completed',
  description: 'Clear Floor 10 on Level 1',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(1, 10),
});

set.addAchievement({
  id: 162947,
  badge: '183296',
  title: 'Where Is Arnie Eggplant?',
  description: 'Clear Floor 1 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 1),
});

set.addAchievement({
  id: 162949,
  badge: '183310',
  title: 'Crossing the Gap',
  description: 'Clear Floor 2 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 2),
});

set.addAchievement({
  id: 162950,
  badge: '183311',
  title: '2 2 Many Blocks',
  description: 'Clear Floor 3 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 3),
});

set.addAchievement({
  id: 162951,
  badge: '183297',
  title: 'I Feel Suffocated',
  description: 'Clear Floor 4 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 4),
});

set.addAchievement({
  id: 162932,
  badge: '183292',
  title: 'Can\'t Touch This',
  description: 'Clear Floor 5 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 5),
});

set.addAchievement({
  id: 162948,
  badge: '183296',
  title: 'Arnie Has Entered the Room',
  description: 'Clear Floor 6 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 6),
});

set.addAchievement({
  id: 162952,
  badge: '183312',
  title: 'Is It a Butterfly?',
  description: 'Clear Floor 7 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 7),
});

set.addAchievement({
  id: 162953,
  badge: '183298',
  title: 'Stacks on Stacks',
  description: 'Clear Floor 8 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 8),
});

set.addAchievement({
  id: 162956,
  badge: '183313',
  title: 'These Gaps Are Getting Scary...',
  description: 'Clear Floor 9 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 9),
});

set.addAchievement({
  id: 162928,
  badge: '185015',
  title: 'Level 2 Completed',
  description: 'Clear Floor 10 on Level 2',
  points: 5,
  type: 'progression',
  conditions: clearPuzzleFloor(2, 10),
});

set.addAchievement({
  id: 162957,
  badge: '183314',
  title: 'Where\'s Pepo the Red Pepper??',
  description: 'Clear Floor 1 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 1),
});

set.addAchievement({
  id: 162959,
  badge: '183299',
  title: 'The Gang Is Here',
  description: 'Clear Floor 2 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 2),
});

set.addAchievement({
  id: 162936,
  badge: '183309',
  title: 'Where Did Everyone Go Now?',
  description: 'Clear Floor 3 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 3),
});

set.addAchievement({
  id: 162960,
  badge: '183322',
  title: 'Gotta Find Everyone Else',
  description: 'Clear Floor 4 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 4),
});

set.addAchievement({
  id: 162933,
  badge: '183293',
  title: 'Can\'t Stop, Won\'t Stop',
  description: 'Clear Floor 5 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 5),
});

set.addAchievement({
  id: 162961,
  badge: '183315',
  title: 'I Think I\'m Lost...',
  description: 'Clear Floor 6 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 6),
});

set.addAchievement({
  id: 162962,
  badge: '183316',
  title: 'Headache',
  description: 'Clear Floor 7 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 7),
});

set.addAchievement({
  id: 162937,
  badge: '183321',
  title: 'Can\'t Give Up Now',
  description: 'Clear Floor 8 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 8),
});

set.addAchievement({
  id: 162954,
  badge: '183298',
  title: 'Blocks Galore',
  description: 'Clear Floor 9 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 9),
});

set.addAchievement({
  id: 162929,
  badge: '185016',
  title: 'Level 3 Completed',
  description: 'Clear Floor 10 on Level 3',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(3, 10),
});

set.addAchievement({
  id: 162964,
  badge: '183317',
  title: 'Rooty Carrot Says That He Is on His Way!',
  description: 'Clear Floor 1 on Level 4',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 1),
});

set.addAchievement({
  id: 162965,
  badge: '183303',
  title: 'Three Blocks and One Cube',
  description: 'Clear Floor 2 on Level 4',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 2),
});

set.addAchievement({
  id: 162963,
  badge: '183318',
  title: 'Reaching...',
  description: 'Clear Floor 3 on Level 4',
  points: 10,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 3),
});

set.addAchievement({
  id: 162955,
  badge: '183298',
  title: 'Is This Ikea?',
  description: 'Clear Floor 4 on Level 4',
  points: 25,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 4),
});

set.addAchievement({
  id: 162934,
  badge: '183294',
  title: 'This Some Real Bulls***',
  description: 'Clear Floor 5 on Level 4',
  points: 25,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 5),
});

set.addAchievement({
  id: 162966,
  badge: '183300',
  title: 'Did Pepo Get Lost Too?',
  description: 'Clear Floor 6 on Level 4',
  points: 25,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 6),
});

set.addAchievement({
  id: 162958,
  badge: '183306',
  title: 'Gotta Find Pepo',
  description: 'Clear Floor 7 on Level 4',
  points: 25,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 7),
});

set.addAchievement({
  id: 162938,
  badge: '183295',
  title: 'Almost',
  description: 'Clear Floor 8 on Level 4',
  points: 25,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 8),
});

set.addAchievement({
  id: 162946,
  badge: '183301',
  title: 'There...',
  description: 'Clear Floor 9 on Level 4',
  points: 25,
  type: 'progression',
  conditions: clearPuzzleFloor(4, 9),
});

set.addAchievement({
  id: 162930,
  badge: '183291',
  title: 'Puzzle Master!!!',
  description: 'Clear Floor 10 on Level 4',
  points: 25,
  type: 'win_condition',
  conditions: clearPuzzleFloor(4, 10),
});

set.addAchievement({
  id: 163137,
  badge: '183466',
  title: 'Find Five Exits in the Forest',
  description: 'Clear 5 floors in a single game of Puzzle Forest',
  points: 25,
  conditions: clearFloorsInOneGame(puzzleForest, 5),
});

set.addAchievement({
  id: 163138,
  badge: '183467',
  title: 'Eat Five Levels at the Picnic',
  description: 'Clear 5 floors in a single game of Mega Picnic',
  points: 25,
  conditions: clearFloorsInOneGame(megaPicnic, 5),
});

set.addAchievement({
  id: 163139,
  badge: '188020',
  title: 'What Am I Practicing For?',
  description: 'Clear 15 floors in a single game of Practice mode',
  points: 5,
  conditions: clearPracticeFloors(15),
});

set.addAchievement({
  id: 162967,
  badge: '188021',
  title: 'I\'m Fast AF Boiii',
  description: 'Clear 15 floors in a single game of Practice mode in under 5 minutes',
  points: 10,
  conditions: clearPracticeFloors(15, underFiveMinutes),
});

export default set;
