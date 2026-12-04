import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 4689, title: 'A-Mazing Tater'});

set.addAchievement({
  id: 162967,
  badge: '188021',
  title: 'I\'m Fast AF Boiii',
  description: 'Complete 15 floors on Practice mode in under Five Minutes (Any Difficulty, In One Session)',
  points: 10,
  conditions: {
    core: $(
      ['',         'Mem', '8bit', 0xc2d5, '<', 'Value', '',     5],
      ['Measured', 'Mem', '8bit', 0xc2d8, '<', 'Delta', '8bit', 0xc2d8, 15],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 18],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x99e2, '=', 'Value', '', 48],
      ['ResetIf', 'Mem', '8bit', 0x99e2, '=', 'Value', '', 33],
      ['ResetIf', 'Mem', '8bit', 0x9969, '=', 'Value', '', 4],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 86],
    ),
  },
});

export default set;
