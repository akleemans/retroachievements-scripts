import {AchievementSet, define as $} from '@cruncheevos/core';

const set = new AchievementSet({gameId: 7884, title: 'Tintin: Prisoners of the Sun'});

const cheatCodeUsed = 0x00c2ff;
const level = 0x00ffe7;
const paused = 0x00dc95;

const LevelEnum = {
  MuseumEnd: 0x04,
  MansionStart: 0x06,
  MansionEnd: 0x09,
  Forest: 0x0a,
};

const progression = (fromLevel, toLevel) => {
  return [
    // Pause on cheats used
    ['PauseIf', 'Mem',   '8bit', cheatCodeUsed, '!=', 'Value', '', 0],
    // Level transition
    ['',        'Delta', '8bit', level,         '=',  'Value', '', fromLevel],
    ['',        'Mem',   '8bit', level,         '=',  'Value', '', toLevel],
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

export default set;
