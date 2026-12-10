import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 4689, title: 'A-Mazing Tater'});

set.addAchievement({
  id: 163136,
  badge: '183462',
  title: 'Beginner Mode? What\'s That?',
  description: 'Complete 10 floors on Beginner mode (In One Session)',
  points: 5,
  conditions: {
    core: $(
      ['',         'Mem',   '8bit', 0xd384, '=',  'Value', '', 1],
      ['AndNext',  'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['Measured', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255, 10],
      ['',         'Mem',   '8bit', 0x9906, '=',  'Value', '', 8,   1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 18],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162935,
  badge: '183295',
  title: 'The Journey Begins Again!',
  description: 'Clear Floor 1 on Level 1',
  points: 1,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 0],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162939,
  badge: '183305',
  title: 'Three Cubes',
  description: 'Clear Floor 2 on Level 1',
  points: 1,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 1],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162940,
  badge: '183306',
  title: 'Fidget Spinner',
  description: 'Clear Floor 3 on Level 1',
  points: 1,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 2],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162942,
  badge: '183307',
  title: 'Here We Go Again!',
  description: 'Clear Floor 4 on Level 1',
  points: 2,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 3],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162931,
  badge: '183290',
  title: 'Baby Steps',
  description: 'Clear Floor 5 on Level 1',
  points: 2,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 4],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162943,
  badge: '183308',
  title: 'That Reminds Me Of Chopsticks',
  description: 'Clear Floor 6 on Level 1',
  points: 2,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 5],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162944,
  badge: '183319',
  title: 'This Is A Breeze',
  description: 'Clear Floor 7 on Level 1',
  points: 3,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 6],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162945,
  badge: '183309',
  title: 'Sweet Potato!',
  description: 'Clear Floor 8 on Level 1',
  points: 3,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 7],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162941,
  badge: '183306',
  title: 'Fidget Spinner Collection',
  description: 'Clear Floor 9 on Level 1',
  points: 3,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 8],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162927,
  badge: '185017',
  title: 'Level 1 Completed',
  description: 'Clear Floor 10 on Level 1',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 0],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 9],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162947,
  badge: '183296',
  title: 'Where Is Arnie Eggplant?',
  description: 'Clear Floor 1 on Level 2 ',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 0],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162949,
  badge: '183310',
  title: 'Crossing The Gap',
  description: 'Clear Floor 2 on Level 2',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 1],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162950,
  badge: '183311',
  title: '2 2 Many Blocks',
  description: 'Clear Floor 3 on Level 2 ',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 2],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162951,
  badge: '183297',
  title: 'I Feel Suffocated',
  description: 'Clear Floor 4 on Level 2',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 3],
      ['', 'Delta', '8bit', 0xc000, '!=', 'Value', '', 8],
      ['', 'Mem',   '8bit', 0xc000, '=',  'Value', '', 8],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26, 1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162932,
  badge: '183292',
  title: 'Can\'t Touch This',
  description: 'Clear Floor 5 on Level 2',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 4],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162948,
  badge: '183296',
  title: 'Arnie Has Entered The Room',
  description: 'Clear Floor 6 on Level 2 ',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 5],
      ['', 'Delta', '8bit', 0xc000, '!=', 'Value', '', 8],
      ['', 'Mem',   '8bit', 0xc000, '=',  'Value', '', 8],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26, 1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162952,
  badge: '183312',
  title: 'Is It A Butterfly?',
  description: 'Clear Floor 7 on Level 2',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 6],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162953,
  badge: '183298',
  title: 'Stacks On Stacks',
  description: 'Clear Floor 8 on Level 2',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 7],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162956,
  badge: '183313',
  title: 'These Gaps Are Getting Scary...',
  description: 'Clear Floor 9 on Level 2',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 8],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162928,
  badge: '185015',
  title: 'Level 2 Completed',
  description: 'Clear Floor 10 on Level 2',
  points: 5,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 9],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162957,
  badge: '183314',
  title: 'Where\'s Pepo The Red Pepper??',
  description: 'Clear Floor 1 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 0],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162959,
  badge: '183299',
  title: 'The Gang Is Here',
  description: 'Clear Floor 2 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 1],
      ['', 'Delta', '8bit', 0xc000, '!=', 'Value', '', 8],
      ['', 'Mem',   '8bit', 0xc000, '=',  'Value', '', 8],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26, 1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162936,
  badge: '183309',
  title: 'Where did everyone go now?',
  description: 'Clear Floor 3 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 2],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162960,
  badge: '183322',
  title: 'Gotta Find Everyone Else',
  description: 'Clear Floor 4 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 3],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162933,
  badge: '183293',
  title: 'Can\'t Stop, Won\'t Stop',
  description: 'Clear Floor 5 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 4],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162961,
  badge: '183315',
  title: 'I Think I\'m Lost...',
  description: 'Clear Floor 6 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 5],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162962,
  badge: '183316',
  title: 'Headache',
  description: 'Clear Floor 7 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 6],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162937,
  badge: '183321',
  title: 'Can\'t Give Up Now',
  description: 'Clear Floor 8 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 7],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162954,
  badge: '183298',
  title: 'Blocks Galore',
  description: 'Clear Floor 9 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 8],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162929,
  badge: '185016',
  title: 'Level 3 Completed',
  description: 'Clear Floor 10 on Level 3',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 9],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162964,
  badge: '183317',
  title: 'Rooty Carrot Says That He Is On His Way!',
  description: 'Clear Floor 1 on Level 4',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 0],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162965,
  badge: '183303',
  title: 'Three Blocks And One Cube',
  description: 'Clear Floor 2 on Level 4',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 1],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162963,
  badge: '183318',
  title: 'Reaching...',
  description: 'Clear Floor 3 on Level 4',
  points: 10,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 2],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162955,
  badge: '183298',
  title: 'Is This Ikea?',
  description: 'Clear Floor 4 on Level 4',
  points: 25,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 3],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162934,
  badge: '183294',
  title: 'This Some Real Bulls***',
  description: 'Clear Floor 5 on Level 4',
  points: 25,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 4],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162966,
  badge: '183300',
  title: 'Did Pepo Get Lost Too?',
  description: 'Clear Floor 6 on Level 4',
  points: 25,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 5],
      ['', 'Delta', '8bit', 0xc000, '!=', 'Value', '', 8],
      ['', 'Mem',   '8bit', 0xc000, '=',  'Value', '', 8],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26, 1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162958,
  badge: '183306',
  title: 'Gotta Find Pepo',
  description: 'Clear Floor 7 on Level 4',
  points: 25,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 6],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162938,
  badge: '183295',
  title: 'Almost',
  description: 'Clear Floor 8 on Level 4',
  points: 25,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 7],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162946,
  badge: '183301',
  title: 'There...',
  description: 'Clear Floor 9 on Level 4',
  points: 25,
  type: 'progression',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 8],
      ['', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255],
      ['', 'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26,  1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 162930,
  badge: '183291',
  title: 'Puzzle Master!!!',
  description: 'Clear Floor 10 on Level 4',
  points: 25,
  type: 'win_condition',
  conditions: {
    core: $(
      ['', 'Mem',   '8bit', 0xd385, '=',  'Value', '', 3],
      ['', 'Mem',   '8bit', 0xd386, '=',  'Value', '', 9],
      ['', 'Delta', '8bit', 0xc000, '!=', 'Value', '', 8],
      ['', 'Mem',   '8bit', 0xc000, '=',  'Value', '', 8],
      ['', 'Mem',   '8bit', 0x9906, '=',  'Value', '', 26, 1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 25],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 4],
    ),
  },
});

set.addAchievement({
  id: 163137,
  badge: '183466',
  title: 'Find Five Exits In The Forest',
  description: 'Complete 5 levels in Puzzle Forest (In One Session)',
  points: 25,
  conditions: $(
    ['',         'Mem',   '8bit', 0xd384, '=',  'Value', '', 1,   1],
    ['',         'Mem',   '8bit', 0x9906, '=',  'Value', '', 4,   1],
    ['',         'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
    ['AndNext',  'Mem',   '8bit', 0xd384, '=',  'Value', '', 1],
    ['AndNext',  'Mem',   '8bit', 0xd385, '=',  'Value', '', 2],
    ['AndNext',  'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
    ['Measured', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255, 5],
    ['ResetIf',  'Mem',   '8bit', 0x9969, '=',  'Value', '', 4],
  ),
});

set.addAchievement({
  id: 163138,
  badge: '183467',
  title: 'Eat Five Levels At The Picnic',
  description: 'Complete 5 levels in Mega Picnic (In One Session)',
  points: 25,
  conditions: $(
    ['',         'Mem',   '8bit', 0xd384, '=',  'Value', '', 1,   1],
    ['',         'Mem',   '8bit', 0x9906, '=',  'Value', '', 4,   1],
    ['',         'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
    ['AndNext',  'Mem',   '8bit', 0xd384, '=',  'Value', '', 1],
    ['AndNext',  'Mem',   '8bit', 0xd385, '=',  'Value', '', 1],
    ['AndNext',  'Mem',   '8bit', 0xc2af, '=',  'Value', '', 255],
    ['Measured', 'Delta', '8bit', 0xc2af, '!=', 'Value', '', 255, 5],
    ['ResetIf',  'Mem',   '8bit', 0x9969, '=',  'Value', '', 4],
  ),
});

set.addAchievement({
  id: 163139,
  badge: '188020',
  title: 'What Am I Practicing For?',
  description: 'Complete 15 floors on Practice Mode (Any Difficulty, In One Session)',
  points: 5,
  conditions: {
    core: $(
      ['',         'Mem', '8bit', 0x990b, '=', 'Value', '',     4,      1],
      ['Measured', 'Mem', '8bit', 0xc2d8, '<', 'Delta', '8bit', 0xc2d8, 15],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 18],
      ['ResetIf', 'Mem', '8bit', 0x9906, '=', 'Value', '', 8],
      ['ResetIf', 'Mem', '8bit', 0x99e2, '=', 'Value', '', 48],
      ['ResetIf', 'Mem', '8bit', 0x99e2, '=', 'Value', '', 33],
      ['ResetIf', 'Mem', '8bit', 0x9969, '=', 'Value', '', 4],
    ),
  },
});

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
