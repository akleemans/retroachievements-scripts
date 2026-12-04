import {AchievementSet, define as $} from '@cruncheevos/core';

const set = new AchievementSet({gameId: 6319, title: 'Spot: The Cool Adventure'});

set.addAchievement({
  id: 307015,
  badge: '339727',
  title: 'Perfect Bonus',
  description: 'Collect 4 Hearts in a bonus round.',
  points: 10,
  conditions: $(
    ['', 'Mem', '8bit', 0xd3a9, '=', 'Value', '', 65],
    ['ResetNextIf', 'Mem', '8bit', 0xd3a9, '!=', 'Value', '', 65],
    ['', 'Mem', '8bit', 0xd3d0, '!=', 'Delta', '8bit', 0xd3d0, 4],
  ),
});

export default set;
