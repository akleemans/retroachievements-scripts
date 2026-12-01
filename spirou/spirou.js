import {AchievementSet, define as $} from '@cruncheevos/core';

const set = new AchievementSet({gameId: 36563, title: 'Spirou'});

const level = 0xc013;
const nextLevel = 0xc014; // 0xff while playing
const difficulty = 0xc5e5;
const previousLevel = 0xc015; // 0xff on the title screen and in the ending
const lives = 0xc4de; // BCD
const hearts = 0xc4dd; // 0-4, 4 = full
const shooting = 0xc2bc; // 0x08 for the first frames of every shot
const bullet = 0xc2f1; // Bullet height on screen, 0x00 = no bullet
const clownMachineHits = 0xc06d; // 0x08 = defeated
const paused = 0xc18e;
const swimming = 0xc2b1;
const fuel = 0xc4df; // 0x09 = full
const score10k = 0xc4eb;
const score100k = 0xc4ec;
const scoreDigits = [0xc4ec, 0xc4eb, 0xc4ea, 0xc4e9, 0xc4e8, 0xc4e7]; // 100k to ones, one decimal digit each
const baseTimerTens = 0xc5f1;

const LevelEnum = {
  Streets: 0x00,
  Playroom: 0x01,
  Metro: 0x02,
  Factory: 0x03,
  Rooftops1: 0x04,
  Rooftops2: 0x05,
  MechaBoss: 0x06,
  Aeroplane: 0x07,
  Mountain: 0x08,
  Catacombs: 0x09,
  Swamps: 0x0a,
  Jungle: 0x0b,
  River: 0x0c,
  Cave: 0x0d,
  Base1: 0x0e,
  Base2: 0x0f,
  CyanidaBoss: 0x10,
};

const DifficultyEnum = {
  Easy: 0x00,
  Medium: 0x01,
  Hard: 0x02,
};

// Object state table: one state byte per object of the current level (0xd820-0xd86f), index = object ID
const objectStateTable = 0xd820;
const objectState = (objectId) => objectStateTable + objectId;
const ObjectStateEnum = {
  Active: 0x01,
  Collected: 0x02, // Heart, hat or fuel
  LifeCollected: 0x04,
};

/* ----------------------------- */

// Cheat code level select opened: it sets Next level to the current level in the middle of the level
const cheatPauseLock = () => [
  ['AndNext', 'Delta', '8bit', level,     '=', 'Mem',   '8bit', level],
  ['AndNext', 'Delta', '8bit', nextLevel, '=', 'Value', '',     0xff],
  ['PauseIf', 'Mem',   '8bit', nextLevel, '=', 'Mem',   '8bit', level, 1],
];

// New run: game over (lives 0 -> 3) or the ending (Cyanida boss -> Streets)
const newRunReset = () => [
  ['AndNext', 'Delta', '8bit', lives,         '=', 'Value', '', 0x00],
  ['ResetIf', 'Mem',   '8bit', lives,         '=', 'Value', '', 0x03],
  ['AndNext', 'Delta', '8bit', level,         '=', 'Value', '', LevelEnum.CyanidaBoss],
  ['AndNext', 'Mem',   '8bit', level,         '=', 'Value', '', LevelEnum.Streets],
  ['ResetIf', 'Mem',   '8bit', previousLevel, '=', 'Value', '', 0xff],
];

// Level end event: Next level goes from "playing" straight to the following level
const progression = (levelId, {hard = false, trigger = false} = {}) => {
  const arr = [
    ['',                       'Mem',   '8bit', level,     '=', 'Value', '', levelId],
    ['',                       'Delta', '8bit', nextLevel, '=', 'Value', '', 0xff],
    [trigger ? 'Trigger' : '', 'Mem',   '8bit', nextLevel, '=', 'Value', '', (levelId + 1) % 0x11],
  ];
  if (hard) {
    arr.push(['', 'Mem', '8bit', difficulty, '=', 'Value', '', DifficultyEnum.Hard]);
  }
  return arr;
};

// Object picked up: its state goes from active to collected
const objectCollected = (objectId, state) => [
  ['', 'Delta', '8bit', objectState(objectId), '=', 'Value', '', ObjectStateEnum.Active],
  ['', 'Mem',   '8bit', objectState(objectId), '=', 'Value', '', state],
];

// Collectable picked up in the given level
const collected = (levelId, objectId, state) => [
  ['', 'Mem', '8bit', level, '=', 'Value', '', levelId],
  ...objectCollected(objectId, state),
];

// Damage lock (a heart or a life lost): cleared outside the given level, so it holds until the level is entered again
const damagePauseLock = (levelId) => [
  ['ResetNextIf', 'Mem',   '8bit', level,  '!=', 'Value', '',     levelId],
  ['PauseIf',     'Delta', '8bit', hearts, '>',  'Mem',   '8bit', hearts,  1],
  ['ResetNextIf', 'Mem',   '8bit', level,  '!=', 'Value', '',     levelId],
  ['PauseIf',     'Delta', '8bit', lives,  '>',  'Mem',   '8bit', lives,   1],
];

// Shot lock: cleared outside the given level, so it holds until the level is entered again
const shotPauseLock = (levelId) => [
  ['ResetNextIf', 'Mem', '8bit', level,    '!=', 'Value', '', levelId],
  ['PauseIf',     'Mem', '8bit', shooting, '=',  'Value', '', 0x08,    1],
];

// Boss damage lock: a lost heart pauses until the fight restarts (a life lost) or the level is left
const bossDamagePauseLock = (levelId) => [
  ['OrNext',      'Mem',   '8bit', level,  '!=', 'Value', '',     levelId],
  ['ResetNextIf', 'Delta', '8bit', lives,  '>',  'Mem',   '8bit', lives],
  ['PauseIf',     'Delta', '8bit', hearts, '>',  'Mem',   '8bit', hearts,  1],
];

// Collected objects out of the given IDs (bit 1 = collected): the count goes from below the target to the target
const objectsCollected = (objectIds, target) => {
  const sum = (type) => objectIds.slice(0, -1).map((id) => ['AddSource', type, 'Bit1', objectState(id)]);
  const last = objectState(objectIds.at(-1));
  return [
    ...sum('Delta'),
    ['',         'Delta', 'Bit1', last, '<',  'Value', '', target],
    ...sum('Mem'),
    ['Measured', 'Mem',   'Bit1', last, '>=', 'Value', '', target],
  ];
};

const alwaysFalse = () => [['', 'Value', '', 0, '=', 'Value', '', 1]];

/* ----------------------------- */

set.addAchievement({
  id: 656409,
  badge: '749364',
  title: 'Heart of New York',
  description: 'Collect a heart in the Streets',
  points: 2,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Streets, 0x1f, ObjectStateEnum.Collected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656410,
  badge: '749724',
  title: 'Pocket-Sized Extra Life',
  description: 'Collect the life in the Playroom',
  points: 2,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Playroom, 0x11, ObjectStateEnum.LifeCollected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656411,
  badge: '749725',
  title: 'Mind the Gap',
  description: 'Finish the Metro without taking damage, stage select is allowed',
  points: 5,
  conditions: $(
    ...progression(LevelEnum.Metro, {trigger: true}),
    ...damagePauseLock(LevelEnum.Metro),
  ),
});

set.addAchievement({
  id: 656412,
  badge: '749726',
  title: 'Pipe Dream',
  description: 'Collect the heart below the pipes in the Factory',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Factory, 0x25, ObjectStateEnum.Collected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

// One alt per hat of the hidden room (objects 0x40-0x43)
set.addAchievement({
  id: 656413,
  badge: '749727',
  title: 'Off the Assembly Line',
  description: 'Find the hidden room in the Factory and collect a hat',
  points: 2,
  type: 'missable',
  conditions: {
    core: $(
      ['', 'Mem', '8bit', level, '=', 'Value', '', LevelEnum.Factory],
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...alwaysFalse(),
      ...newRunReset(),
    ),
    alt2: $(...objectCollected(0x40, ObjectStateEnum.Collected)),
    alt3: $(...objectCollected(0x41, ObjectStateEnum.Collected)),
    alt4: $(...objectCollected(0x42, ObjectStateEnum.Collected)),
    alt5: $(...objectCollected(0x43, ObjectStateEnum.Collected)),
  },
});

set.addAchievement({
  id: 656414,
  badge: '749728',
  title: 'End of the Shift',
  description: 'Finish the Factory',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.Factory),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656415,
  badge: '749729',
  title: 'Overtime',
  description: 'Finish the Factory on Hard difficulty',
  points: 10,
  conditions: {
    core: $(
      ...progression(LevelEnum.Factory, {hard: true}),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656416,
  badge: '749730',
  title: 'A Life on the Rooftops',
  description: 'Collect the life in Rooftops 1',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Rooftops1, 0x00, ObjectStateEnum.LifeCollected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656417,
  badge: '749731',
  title: 'No Micropulsor Needed',
  description: 'Finish Rooftops 1 without shooting, stage select is allowed',
  points: 5,
  conditions: $(
    ...progression(LevelEnum.Rooftops1, {trigger: true}),
    ...shotPauseLock(LevelEnum.Rooftops1),
  ),
});

const rooftops2Hats = [0x00, 0x01, 0x02, 0x05, 0x09, 0x0a, 0x0f, 0x10];

set.addAchievement({
  id: 656843,
  badge: '749732',
  title: 'Eight Hats High',
  description: 'Find the hidden hats and collect a total of 8 hats in Rooftops 2',
  points: 5,
  type: 'missable',
  conditions: {
    core: $(
      ['MeasuredIf', 'Mem', '8bit', level, '=', 'Value', '', LevelEnum.Rooftops2],
      ...objectsCollected(rooftops2Hats, 8),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656844,
  badge: '749733',
  title: 'Scrap Metal',
  description: 'Defeat the Mecha boss without taking damage, stage select is allowed',
  points: 10,
  conditions: $(
    ...progression(LevelEnum.MechaBoss, {trigger: true}),
    ...bossDamagePauseLock(LevelEnum.MechaBoss),
  ),
});

// Fuel ran out in flight (1 -> 0): cleared by a lost life (crashing refills the fuel) or by leaving the Aeroplane
const fuelRanOut = () => [
  ['OrNext',      'Mem',   '8bit', level, '!=', 'Value', '',     LevelEnum.Aeroplane],
  ['ResetNextIf', 'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives],
  ['AndNext',     'Delta', '8bit', fuel,  '=',  'Value', '',     0x01],
  ['',            'Mem',   '8bit', fuel,  '=',  'Value', '',     0x00,                1],
];

set.addAchievement({
  id: 656845,
  badge: '749734',
  title: 'Refuelled in Mid-Air',
  description: 'Recover from having 0 fuel in the Aeroplane',
  points: 5,
  type: 'missable',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', level, '=', 'Value', '', LevelEnum.Aeroplane],
      ...fuelRanOut(),
      ['', 'Delta', '8bit', fuel, '=', 'Value', '', 0x00],
      ['', 'Mem',   '8bit', fuel, '=', 'Value', '', 0x09],
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656846,
  badge: '749735',
  title: 'In Pursuit of Cyanida',
  description: 'Collect the life in the Aeroplane',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Aeroplane, 0x08, ObjectStateEnum.LifeCollected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656847,
  badge: '749736',
  title: 'Peak Performance',
  description: 'Collect the life in the Mountain',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Mountain, 0x19, ObjectStateEnum.LifeCollected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656848,
  badge: '749737',
  title: 'Buried Treasure',
  description: 'Collect the life in the Catacombs',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Catacombs, 0x07, ObjectStateEnum.LifeCollected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656849,
  badge: '749738',
  title: 'Escaping the Catacombs',
  description: 'Finish the Catacombs',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.Catacombs),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656850,
  badge: '749739',
  title: 'Dead Serious',
  description: 'Finish the Catacombs on Hard difficulty',
  points: 10,
  conditions: {
    core: $(
      ...progression(LevelEnum.Catacombs, {hard: true}),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

// 20 hats on all difficulties, 0x18 is Easy only
const swampsHats = [
  0x02, 0x06, 0x07, 0x0a, 0x0b, 0x0d, 0x0e, 0x10, 0x12, 0x14, 0x15,
  0x18, 0x1a, 0x1c, 0x1e, 0x21, 0x26, 0x27, 0x29, 0x2b, 0x2e,
];

set.addAchievement({
  id: 656851,
  badge: '749740',
  title: 'Swamp Hatter',
  description: 'Collect at least 18 hats in the Swamps',
  points: 10,
  type: 'missable',
  conditions: {
    core: $(
      ['MeasuredIf', 'Mem', '8bit', level, '=', 'Value', '', LevelEnum.Swamps],
      ...objectsCollected(swampsHats, 18),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656852,
  badge: '749741',
  title: 'Jungle Fever',
  description: 'Collect the life in the Jungle',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Jungle, 0x0f, ObjectStateEnum.LifeCollected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656853,
  badge: '749742',
  title: 'Spirou and Spip on the Raft',
  description: 'Finish the River Raft with full hearts',
  points: 10,
  type: 'missable',
  conditions: {
    core: $(
      ...progression(LevelEnum.River),
      ['', 'Mem', '8bit', hearts, '=', 'Value', '', 0x04],
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656854,
  badge: '749743',
  title: 'Ten Seconds Under',
  description: 'Swim continuously for at least 10 seconds in the River Raft and finish the level',
  points: 10,
  type: 'missable',
  conditions: {
    core: $(
      ...progression(LevelEnum.River, {trigger: true}),
      ...cheatPauseLock(),
    ),
    // Swim lock: set outside the River and on a lost life, cleared by the 600th frame of a swim in a row
    alt1: $(
      ['PauseIf',     'Mem',   '8bit', paused,   '=',  'Value', '',     0x01],
      ['ResetNextIf', 'Mem',   '8bit', swimming, '=',  'Value', '',     0x00],
      ['AndNext',     'Mem',   '8bit', swimming, '=',  'Value', '',     0x01,            600],
      ['ResetNextIf', 'Mem',   '8bit', swimming, '=',  'Value', '',     0x01],
      ['OrNext',      'Mem',   '8bit', level,    '!=', 'Value', '',     LevelEnum.River],
      ['PauseIf',     'Delta', '8bit', lives,    '>',  'Mem',   '8bit', lives,           1],
    ),
    // Progress of the current swim
    alt2: $(
      ['MeasuredIf',  'Mem', '8bit', level,    '=', 'Value', '', LevelEnum.River],
      ['PauseIf',     'Mem', '8bit', paused,   '=', 'Value', '', 0x01],
      ['ResetNextIf', 'Mem', '8bit', swimming, '=', 'Value', '', 0x00],
      ['Measured%',   'Mem', '8bit', swimming, '=', 'Value', '', 0x01,            600],
      ...newRunReset(),
      ...alwaysFalse(),
    ),
  },
});

// One alt per hat of the hidden area (objects 0x1a, 0x1c, 0x20)
set.addAchievement({
  id: 656855,
  badge: '749744',
  title: 'Spelunker',
  description: 'Find the hidden area in the Cave and collect a hat',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      ['', 'Mem', '8bit', level, '=', 'Value', '', LevelEnum.Cave],
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...alwaysFalse(),
      ...newRunReset(),
    ),
    alt2: $(...objectCollected(0x1a, ObjectStateEnum.Collected)),
    alt3: $(...objectCollected(0x1c, ObjectStateEnum.Collected)),
    alt4: $(...objectCollected(0x20, ObjectStateEnum.Collected)),
  },
});

set.addAchievement({
  id: 656856,
  badge: '749745',
  title: 'Behind Enemy Lines',
  description: 'Collect the hidden life in the Base',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Base1, 0x13, ObjectStateEnum.LifeCollected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

// Bullet lock: the 13th bullet in the fight pauses until the fight is left (Clown machine is object 0x0f)
const clownMachine = objectState(0x0f);
const bulletPauseLock = (maxBullets) => [
  ['OrNext',      'Mem',   '8bit', level,        '!=', 'Value', '', LevelEnum.Base1],
  ['ResetNextIf', 'Mem',   '8bit', clownMachine, '!=', 'Value', '', ObjectStateEnum.Active],
  ['AndNext',     'Delta', '8bit', bullet,       '=',  'Value', '', 0x00],
  ['PauseIf',     'Mem',   '8bit', bullet,       '!=', 'Value', '', 0x00,                   maxBullets + 1],
];

set.addAchievement({
  id: 656857,
  badge: '749746',
  title: 'Clown Machine',
  description: 'Beat the Clown machine with 12 shots or fewer, stage select is allowed',
  points: 10,
  conditions: $(
    ['',        'Mem',   '8bit', level,            '=', 'Value', '', LevelEnum.Base1],
    ['',        'Mem',   '8bit', clownMachine,     '=', 'Value', '', ObjectStateEnum.Active],
    ['Trigger', 'Delta', '8bit', clownMachineHits, '=', 'Value', '', 0x07],
    ['Trigger', 'Mem',   '8bit', clownMachineHits, '=', 'Value', '', 0x08],
    ...bulletPauseLock(12),
  ),
});

// Base 2 timer: 40 or more left means a tens digit of 4 or more
set.addAchievement({
  id: 656858,
  badge: '749747',
  title: 'Not a Second to Lose',
  description: 'Finish the second part of Base with at least 40 seconds left on the timer, stage select is allowed',
  points: 3,
  conditions: $(
    ...progression(LevelEnum.Base2, {trigger: true}),
    ['', 'Mem', '8bit', baseTimerTens, '>=', 'Value', '', 0x04],
  ),
});

set.addAchievement({
  id: 656859,
  badge: '749748',
  title: 'Back to Champignac',
  description: 'Defeat Cyanida and beat the game',
  points: 25,
  type: 'win_condition',
  conditions: {
    core: $(
      ...progression(LevelEnum.CyanidaBoss),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656860,
  badge: '749749',
  title: 'Short Circuit',
  description: 'Defeat Cyanida on Hard difficulty',
  points: 25,
  conditions: {
    core: $(
      ...progression(LevelEnum.CyanidaBoss, {hard: true}),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656861,
  badge: '749750',
  title: 'No Recharge for Cyanida',
  description: 'Defeat Cyanida without taking damage, stage select is allowed',
  points: 10,
  conditions: $(
    ...progression(LevelEnum.CyanidaBoss, {trigger: true}),
    ...bossDamagePauseLock(LevelEnum.CyanidaBoss),
  ),
});

// Hat trade: lives go up on the level end screen (Next level = Level + 1)
set.addAchievement({
  id: 656862,
  badge: '749751',
  title: 'Twenty-Five Hats Make a Head',
  description: 'Get a life by collecting 25 hats',
  points: 5,
  conditions: {
    core: $(
      ['AddSource', 'Mem',   '8bit', level],
      ['',          'Value', '',     1,     '=', 'Mem', '8bit', nextLevel],
      ['',          'Delta', '8bit', lives, '<', 'Mem', '8bit', lives],
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656863,
  badge: '749752',
  title: 'High Score Hotel',
  description: 'Reach a score of at least 70,000',
  points: 10,
  conditions: {
    core: $(
      // Score in units of 10,000: 100k digit * 10 + 10k digit
      ['AddSource', 'Delta', '8bit', score100k, '*',  'Value', '', 10],
      ['',          'Delta', '8bit', score10k,  '<',  'Value', '', 7],
      ['AddSource', 'Mem',   '8bit', score100k, '*',  'Value', '', 10],
      ['',          'Mem',   '8bit', score10k,  '>=', 'Value', '', 7],
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

/* ========= LEADERBOARDS ========= */

// Score: AddSource for the 100k to tens digits, the caller adds the ones digit
const addScore = (type) => scoreDigits.slice(0, 5).map((address, i) =>
  ['AddSource', type, '8bit', address, '*', 'Value', '', 10 ** (5 - i)]);
const scoreOnes = scoreDigits[5];

set.addLeaderboard({
  title: 'High Score',
  description: 'Score the most points',
  lowerIsBetter: false,
  type: 'SCORE',
  conditions: {
    start: {
      core: $(
        // Stage select lock, released when a new run loads the Streets with a score of 0
        ['AndNext', 'Delta', '8bit', nextLevel, '=', 'Value', '', 0x00],
        ['AndNext', 'Mem',   '8bit', nextLevel, '=', 'Value', '', 0xff],
        ['AndNext', 'Mem',   '8bit', level,     '=', 'Value', '', LevelEnum.Streets],
        ...addScore('Mem'),
        ['ResetNextIf', 'Mem',   '8bit', scoreOnes, '=', 'Value', '',     0],
        // A game over in the Streets also writes Next level 0xff -> 0x00, but changes the lives
        ['AndNext',     'Delta', '8bit', lives,     '=', 'Mem',   '8bit', lives],
        ...cheatPauseLock(),
      ),
      // Game over: lives 0 -> 3 and Next level 0xff -> 0x00 (a new game from the title writes 0x00 -> 0xff)
      alt1: $(
        ['', 'Delta', '8bit', lives,     '=', 'Value', '', 0x00],
        ['', 'Mem',   '8bit', lives,     '=', 'Value', '', 0x03],
        ['', 'Delta', '8bit', nextLevel, '=', 'Value', '', 0xff],
        ['', 'Mem',   '8bit', nextLevel, '=', 'Value', '', 0x00],
      ),
      // Game beaten
      alt2: $(
        ...progression(LevelEnum.CyanidaBoss),
      ),
    },
    cancel: '0=1',
    submit: '0=0',
    value: $(
      // Delta: the score is already 0 on the game over frame
      ...addScore('Delta'),
      ['Measured', 'Delta', '8bit', scoreOnes],
    ),
  },
});

export default set;
