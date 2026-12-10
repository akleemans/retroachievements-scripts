import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 6514, title: 'Trax'});

set.addAchievement({
  id: 165471,
  badge: '186313',
  title: 'Strike Fast - Boss Rush',
  description: 'Beat the Boss Rush within 2 minutes and 30 seconds',
  points: 10,
  conditions: {
    core: $(
      ['',        'Delta', '8bit', 0xc913, '=',  'Value', '',     4],
      ['Trigger', 'Mem',   '8bit', 0xc913, '=',  'Value', '',     5],
      // Timer starts with the boss music, like the Boss Rush leaderboard
      ['AndNext', 'Mem',   '8bit', 0xc913, '=',  'Value', '',     4],
      ['AndNext', 'Mem',   '8bit', 0xc805, '=',  'Value', '',     0x4e,   1],
      ['PauseIf', 'Delta', '8bit', 0xff8b, '!=', 'Mem',   '8bit', 0xff8b, 9000],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0xc805, '=', 'Value', '', 72],
      ['ResetIf', 'Mem', '8bit', 0xc916, '=', 'Value', '', 0],
    ),
    alt2: $(
      ['AndNext', 'Delta', '8bit', 0xc913, '=', 'Value', '', 3],
      ['ResetIf', 'Mem',   '8bit', 0xc913, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 167500,
  badge: '188395',
  title: 'Skilled - Multiplayer',
  description: 'Win A Multi Mode Match Without Pressing A',
  points: 5,
  conditions: {
    core: $(
      ['PauseIf', 'Mem',   'Bit0', 0xff98, '>', 'Delta', 'Bit0', 0x0, 1],
      ['AndNext', 'Delta', '8bit', 0xc279, '=', 'Value', '',     2],
      ['',        'Mem',   '8bit', 0xdcc2, '=', 'Value', '',     255],
      ['AndNext', 'Delta', '8bit', 0xc27a, '=', 'Value', '',     2],
      ['',        'Mem',   '8bit', 0xdcc3, '=', 'Value', '',     255],
      ['AndNext', 'Delta', '8bit', 0xc27b, '=', 'Value', '',     2],
      ['',        'Mem',   '8bit', 0xdcc4, '=', 'Value', '',     255],
      ['',        'Delta', '8bit', 0xdcbe, '=', 'Value', '',     255],
      ['',        'Mem',   '8bit', 0xdcbe, '=', 'Value', '',     100],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0xdcc1, '=', 'Value', '', 255],
      ['ResetIf', 'Mem', '8bit', 0x9c20, '=', 'Value', '', 240],
      ['ResetIf', 'Mem', '8bit', 0xc916, '=', 'Value', '', 0],
    ),
  },
});

export default set;
