import { AchievementSet, define as $ } from '@cruncheevos/core'
const set = new AchievementSet({ gameId: 6514, title: 'Trax' })

set.addAchievement({
  id: 165471,
  badge: '186313',
  title: 'Strike Fast - Boss Rush',
  description: 'Beat the Boss Rush within 2 minutes and 30 seconds',
  points: 10,
  conditions: {
    core: $(
      ['', 'Mem', '8bit', 0xc913, '=', 'Value', '', 5],
      ['Trigger', 'Mem', '8bit', 0xc805, '=', 'Value', '', 80],
      ['PauseIf', 'Mem', '8bit', 0xff8b, '!=', 'Delta', '8bit', 0xff8b, 9000],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0xc805, '=', 'Value', '', 72],
      ['ResetIf', 'Mem', '8bit', 0xc916, '=', 'Value', '', 0],
    ),
    alt2: $(
      ['AndNext', 'Delta', '8bit', 0xc913, '=', 'Value', '', 3],
      ['ResetIf', 'Mem', '8bit', 0xc913, '=', 'Value', '', 4],
    ),
  },
});

export default set;
