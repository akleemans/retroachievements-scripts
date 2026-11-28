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
const progression = (levelId, hard) => {
  const arr = [
    ['', 'Mem',   '8bit', level,     '=', 'Value', '', levelId],
    ['', 'Delta', '8bit', nextLevel, '=', 'Value', '', 0xff],
    ['', 'Mem',   '8bit', nextLevel, '=', 'Value', '', (levelId + 1) % 0x11],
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

const alwaysFalse = () => [['', 'Value', '', 0, '=', 'Value', '', 1]];

/* ----------------------------- */

set.addAchievement({
  id: 656409,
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
  title: 'Mind the Gap',
  description: 'Finish the Metro without taking damage, stage select is allowed',
  points: 5,
  conditions: $(
    ...progression(LevelEnum.Metro),
    ...damagePauseLock(LevelEnum.Metro),
  ),
});

set.addAchievement({
  id: 656412,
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
  title: 'Overtime',
  description: 'Finish the Factory on Hard difficulty',
  points: 10,
  conditions: {
    core: $(
      ...progression(LevelEnum.Factory, true),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});

set.addAchievement({
  id: 656416,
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
  title: 'No Micropulsor Needed',
  description: 'Finish Rooftops 1 without shooting, stage select is allowed',
  points: 5,
  conditions: $(
    ...progression(LevelEnum.Rooftops1),
    ...shotPauseLock(LevelEnum.Rooftops1),
  ),
});

// Bullet lock: the 13th bullet in the fight pauses until the fight is left (Clown machine is object 0x0f)
const clownMachine = objectState(0x0f);
const bulletPauseLock = (maxBullets) => [
  ['OrNext',      'Mem',   '8bit', level,        '!=', 'Value', '', LevelEnum.Base1],
  ['ResetNextIf', 'Mem',   '8bit', clownMachine, '!=', 'Value', '', ObjectStateEnum.Active],
  ['AndNext',     'Delta', '8bit', bullet,       '=',  'Value', '', 0x00],
  ['PauseIf',     'Mem',   '8bit', bullet,       '!=', 'Value', '', 0x00, maxBullets + 1],
];

set.addAchievement({
  title: 'Clown Machine',
  description: 'Beat the Clown machine with 12 shots or fewer, stage select is allowed',
  points: 10,
  conditions: $(
    ['', 'Mem',   '8bit', level,            '=', 'Value', '', LevelEnum.Base1],
    ['', 'Delta', '8bit', clownMachineHits, '=', 'Value', '', 0x07],
    ['', 'Mem',   '8bit', clownMachineHits, '=', 'Value', '', 0x08],
    ...bulletPauseLock(12),
  ),
});

export default set;
