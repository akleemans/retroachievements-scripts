import {AchievementSet, define as $} from '@cruncheevos/core';

const set = new AchievementSet({gameId: 6319, title: 'Spot: The Cool Adventure'});

set.addAchievement({
  id: 307015,
  badge: '339727',
  title: 'Perfect Bonus',
  description: 'Collect 4 Hearts in a bonus round.',
  points: 10,
  conditions: $(
    ['',            'Mem',   '8bit', 0xd11d, '=',  'Value', '',     0x0a],
    // hearts behind the barrier are added one by one when the bonus round ends
    ['ResetNextIf', 'Mem',   '8bit', 0xd11d, '!=', 'Value', '',     0x0a],
    // previous frame in the bonus round too, so an activation mid-round doesn't count a change
    ['AndNext',     'Delta', '8bit', 0xd11d, '=',  'Value', '',     0x0a],
    ['',            'Delta', '8bit', 0xd3d0, '!=', 'Mem',   '8bit', 0xd3d0, 4],
  ),
});

export default set;
