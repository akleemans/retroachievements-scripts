import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 2577, title: 'TaleSpin'});

set.addAchievement({
  id: 156147,
  badge: '175851',
  title: 'Bonus Room Completion 1',
  description: 'Found and completed a bonus room in stage 1',
  points: 3,
  conditions: $(
    ['AndNext', 'Delta', '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6,   1],
    ['AndNext', 'Delta', '16bit',  0xceea, '=', 'Value', '', 1],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 1],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Prior', '8bit',   0xcd67, '=', 'Value', '', 0],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 521, 1],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
  ),
});

set.addAchievement({
  id: 156148,
  badge: '175852',
  title: 'Bonus Room Completion 2',
  description: 'Found and completed a bonus room in stage 2',
  points: 3,
  conditions: $(
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 521, 1],
    ['AndNext', 'Delta', '8bit',   0xcd67, '=', 'Value', '', 1],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6,   1],
    ['AndNext', 'Delta', '16bit',  0xceea, '=', 'Value', '', 1],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 2],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Prior', '8bit',   0xcd67, '=', 'Value', '', 1],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 521, 1],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
  ),
});

set.addAchievement({
  id: 156152,
  badge: '175856',
  title: 'Bonus Room Completionist 2',
  description: 'Found and completed 2 bonus rooms in stage 2 (in same life)',
  points: 5,
  conditions: $(
    ['',        'Delta', '16bit', 0xceea, '=', 'Value', '',     521,    75],
    ['AndNext', 'Delta', '8bit',  0xcd67, '=', 'Value', '',     1],
    ['',        'Mem',   '8bit',  0xcd67, '=', 'Value', '',     6,      2],
    ['AndNext', 'Delta', '16bit', 0xceea, '=', 'Value', '',     1],
    ['',        'Mem',   '16bit', 0xceea, '=', 'Value', '',     0,      2],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     2],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     3],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     4],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     5],
    ['',        'Mem',   '8bit',  0xceec, '=', 'Value', '',     0],
    ['ResetIf', 'Mem',   '8bit',  0xcd65, '<', 'Delta', '8bit', 0xcd65],
  ),
});

set.addAchievement({
  id: 156149,
  badge: '175853',
  title: 'Bonus Room Completion 3',
  description: 'Found and completed a bonus room in stage 3',
  points: 3,
  conditions: $(
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 521, 1],
    ['AndNext', 'Delta', '8bit',   0xcd67, '=', 'Value', '', 2],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6,   1],
    ['AndNext', 'Delta', '16bit',  0xceea, '=', 'Value', '', 1],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 3],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Prior', '8bit',   0xcd67, '=', 'Value', '', 2],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 521, 1],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
  ),
});

set.addAchievement({
  id: 156153,
  badge: '175857',
  title: 'Bonus Room Completionist 3 ',
  description: 'Found and completed 2 bonus rooms in stage 3 (in same life)',
  points: 5,
  conditions: $(
    ['',        'Delta', '16bit', 0xceea, '=', 'Value', '',     521,    75],
    ['AndNext', 'Delta', '8bit',  0xcd67, '=', 'Value', '',     2],
    ['',        'Mem',   '8bit',  0xcd67, '=', 'Value', '',     6,      2],
    ['AndNext', 'Delta', '16bit', 0xceea, '=', 'Value', '',     1],
    ['',        'Mem',   '16bit', 0xceea, '=', 'Value', '',     0,      2],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     1],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     3],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     4],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     5],
    ['',        'Mem',   '8bit',  0xceec, '=', 'Value', '',     0],
    ['ResetIf', 'Mem',   '8bit',  0xcd65, '<', 'Delta', '8bit', 0xcd65],
  ),
});

set.addAchievement({
  id: 156150,
  badge: '175854',
  title: 'Bonus Room Completion 4',
  description: 'Found and completed a bonus room in stage 4',
  points: 3,
  conditions: $(
    ['AndNext', 'Delta', '8bit',   0xcd67, '=', 'Value', '', 3],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6,   1],
    ['AndNext', 'Delta', '16bit',  0xceea, '=', 'Value', '', 1],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 4],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Prior', '8bit',   0xcd67, '=', 'Value', '', 3],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 521, 1],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
  ),
});

set.addAchievement({
  id: 156154,
  badge: '175858',
  title: 'Bonus Room Completionist 4',
  description: 'Found and completed 2 bonus rooms in stage 4 (in same life)',
  points: 5,
  conditions: $(
    ['',        'Delta', '16bit', 0xceea, '=', 'Value', '',     521,    75],
    ['AndNext', 'Delta', '8bit',  0xcd67, '=', 'Value', '',     3],
    ['',        'Mem',   '8bit',  0xcd67, '=', 'Value', '',     6,      2],
    ['AndNext', 'Delta', '16bit', 0xceea, '=', 'Value', '',     1],
    ['',        'Mem',   '16bit', 0xceea, '=', 'Value', '',     0,      2],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     2],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     1],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     4],
    ['ResetIf', 'Mem',   '8bit',  0xcd67, '=', 'Value', '',     5],
    ['',        'Mem',   '8bit',  0xceec, '=', 'Value', '',     0],
    ['ResetIf', 'Mem',   '8bit',  0xcd65, '<', 'Delta', '8bit', 0xcd65],
  ),
});

set.addAchievement({
  id: 156151,
  badge: '175855',
  title: 'Bonus Room Completion 5 ',
  description: 'Found and completed a bonus room in stage 5',
  points: 3,
  conditions: $(
    ['AndNext', 'Delta', '8bit',   0xcd67, '=', 'Value', '', 4],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6,   1],
    ['AndNext', 'Delta', '16bit',  0xceea, '=', 'Value', '', 1],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 5],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Prior', '8bit',   0xcd67, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 6],
    ['',        'Mem',   '16bit',  0xceea, '=', 'Value', '', 521, 1],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
  ),
});

set.addAchievement({
  id: 156165,
  badge: '175869',
  title: 'Treasure Hunting Stage 1',
  description: 'Gather 17 Lord and 5 Bags',
  points: 4,
  conditions: $(
    ['AndNext', 'Delta', '8bit', 0xcd8e, '<=', 'Value', '', 16],
    ['',        'Mem',   '8bit', 0xcd8e, '>=', 'Value', '', 17, 1],
    ['AndNext', 'Delta', '8bit', 0xcd90, '<=', 'Value', '', 4],
    ['',        'Mem',   '8bit', 0xcd90, '>=', 'Value', '', 5,  1],
    ['',        'Mem',   '8bit', 0xcd67, '=',  'Value', '', 0],
    ['PauseIf', 'Mem',   '8bit', 0xcd67, '!=', 'Value', '', 0],
    ['',        'Mem',   '8bit', 0xceec, '=',  'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156166,
  badge: '175870',
  title: 'Treasure Hunting Stage 2',
  description: 'Gather at least 5 Lord and 11 Bags',
  points: 5,
  conditions: $(
    ['AndNext', 'Delta', '8bit', 0xcd8e, '<=', 'Value', '', 4],
    ['',        'Mem',   '8bit', 0xcd8e, '>=', 'Value', '', 5,  1],
    ['',        'Mem',   '8bit', 0xcd90, '>=', 'Value', '', 11, 1],
    ['',        'Mem',   '8bit', 0xcd67, '=',  'Value', '', 1],
    ['PauseIf', 'Mem',   '8bit', 0xcd67, '!=', 'Value', '', 1],
    ['',        'Mem',   '8bit', 0xceec, '=',  'Value', '', 0],
    ['',        'Delta', '8bit', 0xcd8e, '!=', 'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156167,
  badge: '175871',
  title: 'Treasure Hunting Stage 3',
  description: 'Gather at least 12 Lord and 6 Bags',
  points: 5,
  conditions: $(
    ['AndNext', 'Delta', '8bit', 0xcd8e, '<=', 'Value', '', 11],
    ['',        'Mem',   '8bit', 0xcd8e, '>=', 'Value', '', 12, 1],
    ['AndNext', 'Delta', '8bit', 0xcd90, '<=', 'Value', '', 5],
    ['',        'Mem',   '8bit', 0xcd90, '>=', 'Value', '', 6,  1],
    ['',        'Mem',   '8bit', 0xcd67, '=',  'Value', '', 2],
    ['PauseIf', 'Mem',   '8bit', 0xcd67, '!=', 'Value', '', 2],
    ['',        'Mem',   '8bit', 0xceec, '=',  'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156168,
  badge: '175872',
  title: 'Treasure Hunting Stage 4 ',
  description: 'Gather at least 16 Lord and 9 Bags',
  points: 5,
  conditions: $(
    ['AndNext', 'Delta', '8bit', 0xcd8e, '<=', 'Value', '', 15],
    ['',        'Mem',   '8bit', 0xcd8e, '>=', 'Value', '', 16, 1],
    ['AndNext', 'Delta', '8bit', 0xcd90, '<=', 'Value', '', 8],
    ['',        'Mem',   '8bit', 0xcd90, '>=', 'Value', '', 9,  1],
    ['',        'Mem',   '8bit', 0xcd67, '=',  'Value', '', 3],
    ['PauseIf', 'Mem',   '8bit', 0xcd67, '!=', 'Value', '', 3],
    ['',        'Mem',   '8bit', 0xceec, '=',  'Value', '', 0],
    ['',        'Delta', '8bit', 0xcd8e, '!=', 'Value', '', 0],
    ['',        'Delta', '8bit', 0xcd90, '!=', 'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156169,
  badge: '175873',
  title: 'Treasure Hunting Stage 5 ',
  description: 'Gather at least 1 Lord and 3 Bags',
  points: 5,
  conditions: $(
    ['AndNext', 'Delta', '8bit', 0xcd8e, '=',  'Value', '', 0],
    ['',        'Mem',   '8bit', 0xcd8e, '=',  'Value', '', 1, 1],
    ['AndNext', 'Delta', '8bit', 0xcd90, '<=', 'Value', '', 2],
    ['',        'Mem',   '8bit', 0xcd90, '>=', 'Value', '', 3, 1],
    ['',        'Mem',   '8bit', 0xcd67, '=',  'Value', '', 4],
    ['PauseIf', 'Mem',   '8bit', 0xcd67, '!=', 'Value', '', 4],
    ['',        'Mem',   '8bit', 0xceec, '=',  'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156161,
  badge: '175865',
  title: 'Submarine Power',
  description: 'Destroy the submarine and continue to the next level',
  points: 5,
  type: 'progression',
  conditions: $(
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
    ['',        'Delta', '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 1],
  ),
});

set.addAchievement({
  id: 156170,
  badge: '175874',
  title: 'Was that a Snail?!',
  description: 'Complete stage 2 and buy your upgrades',
  points: 5,
  type: 'progression',
  conditions: $(
    ['',        'Delta', '8bit',   0xcd67, '=', 'Value', '', 1],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 2],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
  ),
});

set.addAchievement({
  id: 156155,
  badge: '175859',
  title: 'Crocodile Temple',
  description: 'Complete stage 3',
  points: 5,
  type: 'progression',
  conditions: $(
    ['',        'Delta', '8bit',   0xcd67, '=', 'Value', '', 2],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 3],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['ResetIf', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 3,   100],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
  ),
});

set.addAchievement({
  id: 156156,
  badge: '175860',
  title: 'Crocodile Temple (flawless)',
  description: 'Destroyed stage 3 boss without getting hit',
  points: 10,
  conditions: $(
    ['',            'Mem',   '8bit', 0xcd67, '=',  'Value', '',     2],
    ['',            'Mem',   '8bit', 0xceec, '=',  'Value', '',     0],
    ['',            'Mem',   '8bit', 0xcdaa, '!=', 'Value', '',     0],
    ['',            'Delta', '8bit', 0xce30, '=',  'Value', '',     1],
    ['Trigger',     'Mem',   '8bit', 0xce30, '!=', 'Value', '',     1],
    ['OrNext',      'Mem',   '8bit', 0xcd67, '!=', 'Value', '',     2],
    ['OrNext',      'Delta', '8bit', 0xcd65, '>',  'Mem',   '8bit', 0xcd65],
    ['ResetNextIf', 'Delta', '8bit', 0xcd66, '>',  'Mem',   '8bit', 0xcd66],
    ['AndNext',     'Mem',   '8bit', 0xcd67, '=',  'Value', '',     2],
    ['AndNext',     'Mem',   '8bit', 0xce30, '=',  'Value', '',     1],
    ['PauseIf',     'Delta', '8bit', 0xcdaa, '>',  'Mem',   '8bit', 0xcdaa, 1],
  ),
});

set.addAchievement({
  id: 156171,
  badge: '175875',
  title: 'Twin planes!',
  description: 'Complete stage 4 and moved onto next stage',
  points: 10,
  type: 'progression',
  conditions: $(
    ['',        'Delta', '8bit',   0xcd67, '=', 'Value', '', 3],
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 4],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
    ['ResetIf', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 4,   100],
  ),
});

set.addAchievement({
  id: 156172,
  badge: '175876',
  title: 'It\'s an Airship!',
  description: 'Destroy the Iron Vulture and complete the game',
  points: 25,
  type: 'win_condition',
  conditions: $(
    ['',        'Mem',   '8bit',   0xcd67, '=', 'Value', '', 5],
    ['',        'Mem',   '8bit',   0xceec, '=', 'Value', '', 0],
    ['AndNext', 'Mem',   '8bit',   0xddfc, '=', 'Value', '', 136],
    ['ResetIf', 'Mem',   'Upper4', 0xddfa, '=', 'Value', '', 4],
    ['AndNext', 'Mem',   '8bit',   0xcd67, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 133, 1],
    ['',        'Delta', '8bit',   0xddfc, '=', 'Value', '', 148],
    ['',        'Mem',   '8bit',   0xddfc, '=', 'Value', '', 219],
  ),
});

set.addAchievement({
  id: 156145,
  badge: '175849',
  title: '50K',
  description: 'Score 50,000 points or more',
  points: 4,
  conditions: $(
    ['', 'Mem',   '16bit', 0xcd68, '>=', 'Value', '', 500],
    ['', 'Delta', '16bit', 0xcd68, '<',  'Value', '', 500],
    ['', 'Delta', '16bit', 0xcd68, '!=', 'Value', '', 0],
    ['', 'Mem',   '8bit',  0xceec, '=',  'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156143,
  badge: '175847',
  title: '100K',
  description: 'Score 100,000 points or more',
  points: 4,
  conditions: $(
    ['', 'Mem',   '16bit', 0xcd68, '>=', 'Value', '', 1000],
    ['', 'Delta', '16bit', 0xcd68, '<',  'Value', '', 1000],
    ['', 'Delta', '16bit', 0xcd68, '!=', 'Value', '', 0],
    ['', 'Mem',   '8bit',  0xceec, '=',  'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156144,
  badge: '175848',
  title: '200K',
  description: 'Score 200,000 points or more',
  points: 5,
  conditions: $(
    ['', 'Mem',   '16bit', 0xcd68, '>=', 'Value', '', 2000],
    ['', 'Delta', '16bit', 0xcd68, '<',  'Value', '', 2000],
    ['', 'Delta', '16bit', 0xcd68, '!=', 'Value', '', 0],
    ['', 'Mem',   '8bit',  0xceec, '=',  'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156142,
  badge: '175846',
  title: '1 Million',
  description: 'Score one million points or more',
  points: 10,
  conditions: $(
    ['', 'Mem',   '16bit', 0xcd68, '>=', 'Value', '', 10000],
    ['', 'Delta', '16bit', 0xcd68, '<',  'Value', '', 10000],
    ['', 'Delta', '16bit', 0xcd68, '!=', 'Value', '', 0],
    ['', 'Mem',   '8bit',  0xceec, '=',  'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156146,
  badge: '175850',
  title: 'Body Parts',
  description: 'Purchase the body parts upgrade',
  points: 4,
  conditions: $(
    ['', 'Delta', '8bit', 0xcdab, '=', 'Value', '', 3],
    ['', 'Mem',   '8bit', 0xcdab, '=', 'Value', '', 4],
    ['', 'Mem',   '8bit', 0xceec, '=', 'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156158,
  badge: '175862',
  title: 'Engine Booster',
  description: 'Purchase Engine Booster upgrade',
  points: 4,
  conditions: $(
    ['', 'Delta', '8bit', 0xcd93, '=', 'Value', '', 0],
    ['', 'Mem',   '8bit', 0xcd93, '=', 'Value', '', 1],
    ['', 'Mem',   '8bit', 0xceec, '=', 'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156160,
  badge: '175864',
  title: 'Rapid Shot',
  description: 'Acquired the Rapid Shot upgrade',
  points: 2,
  conditions: $(
    ['', 'Mem',   '8bit', 0xcd96, '=', 'Value', '', 1],
    ['', 'Delta', '8bit', 0xcd96, '=', 'Value', '', 0],
    ['', 'Mem',   '8bit', 0xceec, '=', 'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156163,
  badge: '175867',
  title: 'Super Rapid Shot',
  description: 'Purchase Super Rapid Shot upgrade',
  points: 5,
  conditions: $(
    ['', 'Delta', '8bit', 0xcd95, '=', 'Value', '', 0],
    ['', 'Mem',   '8bit', 0xcd95, '=', 'Value', '', 1],
    ['', 'Mem',   '8bit', 0xceec, '=', 'Value', '', 0],
  ),
});

set.addAchievement({
  id: 156164,
  badge: '175868',
  title: 'The Mighty Seaducks',
  description: 'Have 10 Seaducks at one time',
  points: 10,
  conditions: $(
    ['', 'Delta', '8bit', 0xcd65, '=', 'Value', '', 9],
    ['', 'Mem',   '8bit', 0xcd65, '=', 'Value', '', 10],
    ['', 'Mem',   '8bit', 0xceec, '=', 'Value', '', 0],
  ),
});

export default set;
