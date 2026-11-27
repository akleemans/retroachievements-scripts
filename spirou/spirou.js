import {AchievementSet, define as $} from '@cruncheevos/core';

const set = new AchievementSet({gameId: 36563, title: 'Spirou'});

const level = 0xc013;
const nextLevel = 0xc014; // 0xff while playing
const difficulty = 0xc5e5;
const previousLevel = 0xc015; // 0xff on the title screen and in the ending
const lives = 0xc4de; // BCD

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
  HeartCollected: 0x02,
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
// Previous level 0xff tells the ending apart from a cheat code jump to the Streets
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

// Collectable picked up: its object state goes from active to collected
const collected = (levelId, objectId, state) => [
  ['', 'Mem',   '8bit', level,                 '=', 'Value', '', levelId],
  ['', 'Delta', '8bit', objectState(objectId), '=', 'Value', '', ObjectStateEnum.Active],
  ['', 'Mem',   '8bit', objectState(objectId), '=', 'Value', '', state],
];

/* ----------------------------- */

set.addAchievement({
  title: 'TODO heart in the streets',
  description: 'Collect a heart in the Streets',
  points: 2,
  type: 'missable',
  conditions: {
    core: $(
      ...collected(LevelEnum.Streets, 0x1f, ObjectStateEnum.HeartCollected),
      ...cheatPauseLock(),
    ),
    alt1: $(
      ...newRunReset(),
    ),
  },
});


set.addAchievement({
  title: 'TODO Finish the Factory',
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


export default set;
