import {AchievementSet, define as $} from '@cruncheevos/core';

const set = new AchievementSet({gameId: 7884, title: 'Tintin: Prisoners of the Sun'});

const cheatCodeUsed = 0x00c2ff;
const level = 0x00ffe7;
const paused = 0x00dc95;
const health = 0x00df87;
const maxHealth = 0x00deef;
const difficulty = 0x00ded7;
const lives = 0x00df88;

const LevelEnum = {
  MuseumEnd: 0x04,
  MansionStart: 0x06,
  MansionEnd: 0x09,
  Forest: 0x0a,
  CarChase: 0x0b,
  Docks: 0x0c,
  RunTheDocks: 0x0d,
  DeckStart: 0x0e,
  DeckEnd: 0x10,
  MarketStart: 0x11,
  MarketEnd: 0x13,
  Cliff: 0x14,
  Condor: 0x15,
  Avalanche: 0x16,
  Jungle: 0x17,
  Waterfall: 0x18,
  CaveStart: 0x19,
  CaveEnd: 0x1c,
  SlidingPuzzle: 0x1d,
  Eclipse: 0x1e,
  Ending: 0x1f,
};

const cheatProtection = () => {
  return [['PauseIf', 'Mem', '8bit', cheatCodeUsed, '!=', 'Value', '', 0]];
};

const progression = (fromLevel, toLevel, trigger = false) => {
  return [
    ...cheatProtection(),
    // Level transition
    ['',                       'Delta', '8bit', level, '=', 'Value', '', fromLevel],
    [trigger ? 'Trigger' : '', 'Mem',   '8bit', level, '=', 'Value', '', toLevel],
  ];
};

/* ----------------------------- */

const keyMuseum = 0x00dccf;
const tintinCarrying = 0x00ffe0;

set.addAchievement({
  title: 'Speedy Delivery',
  description: 'Get the Museum key by carrying boxes for less than 7 seconds total',
  points: 3,
  type: 'missable',
  conditions: {
    core: $(
      // Check if no cheat code used
      ['PauseIf', 'Mem',   '8bit', cheatCodeUsed,  '!=', 'Value', '',     0],
      // Frame count if carrying box more than 7 seconds (while not paused)
      ['AndNext', 'Mem',   '8bit', tintinCarrying, '!=', 'Value', '',     0xff],
      ['AndNext', 'Mem',   '8bit', paused,         '!=', 'Value', '',     0x01],
      ['PauseIf', 'Mem',   '8bit', level,          '=',  'Mem',   '8bit', level, 7 * 60],
      // Show Trigger while challenge still active
      ['',        'Mem',   '8bit', level,          '=',  'Value', '',     0x05],
      // Pop on collecting key
      ['',        'Delta', '8bit', keyMuseum,      '=',  'Value', '',     0x00],
      ['Trigger', 'Mem',   '8bit', keyMuseum,      '=',  'Value', '',     0x01],
    ),
    alt1: $(
      // Reset if entering room
      ['AndNext', 'Delta', '8bit', level, '=', 'Value', '', 0x01],
      ['ResetIf', 'Mem',   '8bit', level, '=', 'Value', '', 0x05],
    ),
  },
});

set.addAchievement({
  title: 'Museum Detective',
  description: 'Finish the Museum',
  points: 3,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.MuseumEnd, LevelEnum.MansionStart),
    ),
  },
});

const duckingState = 0x00dfa5;

set.addAchievement({
  title: 'No Flinching',
  description: 'Finish the Mansion without ducking with at least 2 health remaining',
  points: 10,
  type: 'missable',
  conditions: {
    core: $(
      // Pause on ducking
      ['PauseIf', 'Mem', '8bit', duckingState, '!=',  'Value', '', 0, 1],

      // 2 Health required
      ['',        'Mem', '8bit', health,         '>=',  'Value', '', 2],

      // Pop on end of Mansion
      ...progression(LevelEnum.MansionEnd, LevelEnum.Forest),
    ),
    alt1: $(
      // Level-entry reset
      ['AndNext', 'Delta', '8bit', level, '!=', 'Value', '',     LevelEnum.MansionStart],
      ['ResetIf', 'Mem',   '8bit', level, '=',  'Value', '',     LevelEnum.MansionStart],
      // Reset on death
      ['ResetIf', 'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives],
    ),
  },
});

set.addAchievement({
  title: 'Haunted Mansion',
  description: 'Finish the Mansion',
  points: 3,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.MansionEnd, LevelEnum.Forest),
    ),
  },
});


set.addAchievement({
  title: 'Bullet Dodger',
  description: 'Finish the Forest without taking damage',
  points: 5,
  type: 'missable',
  conditions: {
    core: $(
      // PauseLock if damage taken (without refill after death)
      ['AndNext', 'Delta', '8bit', health, '!=', 'Value', '',     0xff],
      ['PauseIf', 'Delta', '8bit', health, '>',  'Mem',   '8bit', health, 1],
      ...progression(LevelEnum.Forest, LevelEnum.CarChase, true),
    ),
    alt1: $(
      // Level-entry reset
      ['AndNext', 'Delta', '8bit', level, '!=', 'Value', '',     LevelEnum.Forest],
      ['ResetIf', 'Mem',   '8bit', level, '=',  'Value', '',     LevelEnum.Forest],
      // Reset on death
      ['ResetIf', 'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives],
    ),
  },
});

set.addAchievement({
  title: 'Through the Forest',
  description: 'Finish the Forest',
  points: 3,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.Forest, LevelEnum.CarChase),
    ),
  },
});

const carChaseSpeed = 0x00dcdf;

set.addAchievement({
  title: 'Broken Brakes',
  description: 'After reaching 100 kmh, don\'t go below that until the finish of the race',
  points: 10,
  type: 'missable',
  conditions: {
    core: $(
      // PauseLock if speed from 100 or more down below 100
      ['AndNext', 'Delta', '8bit', carChaseSpeed, '>=', 'Value', '', 100],
      ['PauseIf', 'Mem',   '8bit', carChaseSpeed, '<',  'Value', '', 100, 1],

      // Additional check: 100 must be reached at least once
      ['', 'Mem', '8bit', carChaseSpeed,  '>=', 'Value', '', 100, 1],

      ...progression(LevelEnum.CarChase, LevelEnum.Docks, true),
    ),
    alt1: $(
      // Level-entry reset
      ['AndNext', 'Delta', '8bit', level, '!=', 'Value', '',     LevelEnum.CarChase],
      ['ResetIf', 'Mem',   '8bit', level, '=',  'Value', '',     LevelEnum.CarChase],
      // Reset on death
      ['ResetIf', 'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives],
    ),
  },
});


set.addAchievement({
  title: 'Car Chase',
  description: 'Finish the Car race',
  points: 3,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.CarChase, LevelEnum.Docks),
    ),
  },
});

set.addAchievement({
  title: 'Chasing Calculus',
  description: 'Finish the Museum through the Car Chase on Hard difficulty',
  points: 10,
  conditions: {
    core: $(
      // Hard difficulty
      ['', 'Mem', '8bit', difficulty, '=',  'Value', '', 0x02],
      ...progression(LevelEnum.CarChase, LevelEnum.Docks),
    ),
  },
});

set.addAchievement({
  title: 'Healthy Breeze',
  description: 'Finish the Docks with full health',
  points: 5,
  type: 'missable',
  conditions: {
    core: $(
      // Finish with max. health (4 on easy/medium, 3 on hard difficulty)
      ['', 'Mem', '8bit', health, '=',  'Mem', '8bit', maxHealth],
      ...progression(LevelEnum.Docks, LevelEnum.RunTheDocks, true),
    ),
  },
});

set.addAchievement({
  title: 'Dockyard',
  description: 'Finish the Docks',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.Docks, LevelEnum.RunTheDocks),
    ),
  },
});

const lifeCollectedRunTheDocks = 0x00dca7;

set.addAchievement({
  title: 'Between Boxes',
  description: 'Get the 1-up in Run the Docks',
  points: 5,
  type: 'missable',
  conditions: {
    core: $(
      ...cheatProtection(),
      // Level must be Run the Docks
      ['', 'Mem',   '8bit', level,         '=',  'Value', '', LevelEnum.RunTheDocks],

      // Pop on life collection
      ['', 'Delta', '8bit', lifeCollectedRunTheDocks, '=', 'Value', '', 0],
      ['', 'Mem',   '8bit', lifeCollectedRunTheDocks, '=', 'Value', '', 1],
    ),
  },
});

set.addAchievement({
  title: 'Run the Docks',
  description: 'Finish Run the Docks',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.RunTheDocks, LevelEnum.DeckStart),
    ),
  },
});

set.addAchievement({
  title: 'Aboard the Pachacamac',
  description: 'Finish the Deck',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.DeckEnd, LevelEnum.MarketStart),
    ),
  },
});

set.addAchievement({
  title: 'Unexpected Help',
  description: 'Finish the Market',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.MarketEnd, LevelEnum.Cliff),
    ),
  },
});


set.addAchievement({
  title: 'Clever Logistics',
  description: 'Finish the Cliff by only carrying 1 stone',
  points: 5,
  type: 'missable',
  conditions: {
    core: $(
      // PauseLock if carried boxes more than once
      ['AndNext', 'Delta', '8bit', tintinCarrying, '=',  'Value', '', 0xff],
      ['PauseIf', 'Mem',   '8bit', tintinCarrying, '!=', 'Value', '', 0xff, 2],

      // Pop on end of Cliff level
      ...progression(LevelEnum.Cliff, LevelEnum.Condor, true),
    ),
    alt1: $(
      // Level-entry reset
      ['AndNext', 'Delta', '8bit', level, '!=', 'Value', '',     LevelEnum.Cliff],
      ['ResetIf', 'Mem',   '8bit', level, '=',  'Value', '',     LevelEnum.Cliff],
      // Reset on death
      ['ResetIf', 'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives],
    ),
  },
});

set.addAchievement({
  title: 'Cliff Climber',
  description: 'Finish the Cliff',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.Cliff, LevelEnum.Condor),
    ),
  },
});

const condorTime = 0x00dcd0;

set.addAchievement({
  title: 'Shortest Flight Path',
  description: 'Finish the Condor level by only collecting a single clock',
  points: 5,
  type: 'missable',
  conditions: {
    core: $(
      // PauseLock on second clock - timer goes up on start of level and 1 pickup is okay, so pause at 3
      ['PauseIf', 'Delta',   '8bit', condorTime, '<', 'Mem', '8bit', condorTime, 3],
      ...progression(LevelEnum.Condor, LevelEnum.Avalanche, true),
    ),
    alt1: $(
      // Level-entry reset
      ['AndNext', 'Delta', '8bit', level, '!=', 'Value', '',     LevelEnum.Condor],
      ['ResetIf', 'Mem',   '8bit', level, '=',  'Value', '',     LevelEnum.Condor],
      // Reset on death
      ['ResetIf', 'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives],
    ),
  },
});

set.addAchievement({
  title: 'El Cóndor Pasa',
  description: 'Finish the Condor level',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.Condor, LevelEnum.Avalanche),
    ),
  },
});


set.addAchievement({
  title: 'No Peak Too Steep',
  description: 'Finish the Docks through the Condor on hard difficulty',
  points: 10,
  conditions: {
    core: $(
      // Hard difficulty
      ['', 'Mem', '8bit', difficulty, '=',  'Value', '', 0x02],
      ...progression(LevelEnum.Condor, LevelEnum.Avalanche),
    ),
  },
});

const tintinAvalanchePosition = 0x00fff5;

set.addAchievement({
  title: 'Avalanche Escape',
  description: 'Finish the Avalanche without running on the left',
  points: 5,
  type: 'missable',
  conditions: {
    core: $(
      // Pause if "crossing line" too far left
      ['AndNext', 'Delta', '8bit', tintinAvalanchePosition, '>=', 'Value', '', 0x42],
      ['PauseIf', 'Mem',   '8bit', tintinAvalanchePosition, '<',  'Value', '', 0x42, 1],

      // Pop on end of Avalanche
      ...progression(LevelEnum.Avalanche, LevelEnum.Jungle, true),
    ),
    alt1: $(
      // Level-entry reset
      ['AndNext', 'Delta', '8bit', level, '!=', 'Value', '',     LevelEnum.Avalanche],
      ['ResetIf', 'Mem',   '8bit', level, '=',  'Value', '',     LevelEnum.Avalanche],
      // Reset on death
      ['ResetIf', 'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives],
    ),
  },
});


set.addAchievement({
  title: 'Snowy Mountains',
  description: 'Finish the Avalanche',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.Avalanche, LevelEnum.Jungle),
    ),
  },
});

const objectTable = 0x00dd42;

const crocodileHits = () => [...Array(8).keys()].flatMap((i) => {
  const slot = objectTable + (i * 0x10);
  return [
    // Type 0x12/0x13: state 3 reached before the timer ran out
    ['OrNext',  'Delta', '8bit', slot + 9,  '<',  'Value', '', 2],
    ['AndNext', 'Delta', '8bit', slot + 10, '!=', 'Value', '', 1],
    ['AndNext', 'Delta', '8bit', slot + 9,  '<',  'Value', '', 3],
    ['AndNext', 'Mem',   '8bit', slot + 8,  '>=', 'Value', '', 0x12],
    ['AndNext', 'Mem',   '8bit', slot + 8,  '<=', 'Value', '', 0x13],
    ['AddHits', 'Mem',   '8bit', slot + 9,  '=',  'Value', '', 3],
    // Type 0x14: state 2 only happens on a hit
    ['AndNext', 'Delta', '8bit', slot + 9,  '<',  'Value', '', 2],
    ['AndNext', 'Mem',   '8bit', slot + 8,  '=',  'Value', '', 0x14],
    ['AddHits', 'Mem',   '8bit', slot + 9,  '=',  'Value', '', 2],
  ];
});

set.addAchievement({
  title: 'Off With You!',
  description: 'Hit 19 crocodiles in the Jungle',
  points: 10,
  type: 'missable',
  conditions: {
    core: $(
      ...cheatProtection(),
      ['ResetIf',    'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives],
      ['ResetIf',    'Mem',   '8bit', level, '!=', 'Value', '',     LevelEnum.Jungle],
      ['MeasuredIf', 'Mem',   '8bit', level, '=',  'Value', '',     LevelEnum.Jungle],
      ...crocodileHits(),
      ['Measured',   'Value', '', 0, '=', 'Value', '', 1, 19],
    ),
  },
});

set.addAchievement({
  title: 'Paddling Through the Water',
  description: 'Finish the Jungle',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ...progression(LevelEnum.Jungle, LevelEnum.Waterfall),
    ),
  },
});

// set.addAchievement({
//   title: 'Proper Preparation',
//   description: 'Collect 5 lives in one session',
//   points: 10,
//   type: 'missable',
//   conditions: {
//     core: $(
//       ...cheatProtection(),
//       // Collect a life 5 times
//       ['Measured', 'Delta', '8bit', lives, '>',  'Mem',   '8bit', lives, 5],
//     ),
//     // TODO reset on game over
//   },
// });

export default set;
