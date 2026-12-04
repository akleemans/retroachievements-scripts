import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 2567, title: 'Batman: The Animated Series'});

set.addAchievement({
  id: 161428,
  badge: '181461',
  title: 'Hooked on Phonics',
  description: 'Use the Grappling Hook for the first time',
  points: 1,
  conditions: $(['', 'Mem', '8bit', 0xe002, '=', 'Value', '', 5]),
});

set.addAchievement({
  id: 161429,
  badge: '181462',
  title: 'The Caped Crusader\'s Favorite',
  description: 'Grab your first Batarang',
  points: 1,
  conditions: $(['', 'Mem', '8bit', 0xe021, '>', 'Delta', '8bit', 0xe021]),
});

set.addAchievement({
  id: 161430,
  badge: '181463',
  title: 'Prepared for the Night Ahead',
  description: 'Have nine Batarangs',
  points: 2,
  conditions: $(['ResetIf', 'Mem', '8bit', 0xe021, '!=', 'Value', '', 9, 1]),
});

set.addAchievement({
  id: 161431,
  badge: '181464',
  title: 'Christmas with the Joker',
  description: 'Reach the Joker\'s room in Episode 1',
  points: 2,
  conditions: $(['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 5]),
});

set.addAchievement({
  id: 161433,
  badge: '181466',
  title: 'Episode 1: The Joke\'s On You',
  description: 'Foil the Joker\'s plot in Gotham City and clear Episode 1',
  points: 5,
  type: 'progression',
  conditions: $(['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 1]),
});

set.addAchievement({
  id: 161435,
  badge: '181468',
  title: 'The Boy Wonder',
  description: 'Meet up with Robin in Episode 2',
  points: 4,
  conditions: $(['', 'Mem', '8bit', 0xe000, '=', 'Value', '', 2]),
});

set.addAchievement({
  id: 161436,
  badge: '181469',
  title: 'Dreams in Darkness',
  description: 'Reach the Scarecrow\'s room in Episode 2',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 1],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 4],
  ),
});

set.addAchievement({
  id: 161438,
  badge: '181471',
  title: 'Nothing to Fear',
  description: 'Defeat the Scarecrow in Episode 2',
  points: 10,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 1],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 5],
  ),
});

set.addAchievement({
  id: 161439,
  badge: '181472',
  title: 'Heart of Ice',
  description: 'Reach Mr Freeze\'s room in Episode 2',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 1],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 10],
  ),
});

set.addAchievement({
  id: 161441,
  badge: '181474',
  title: 'Episode 2: The Chill of a Lifetime',
  description: 'Foil Mr. Freeze\'s plot in Gotham City and clear Episode 2',
  points: 10,
  type: 'progression',
  conditions: $(['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 2]),
});

set.addAchievement({
  id: 161443,
  badge: '181476',
  title: 'The Cat and the Claw',
  description: 'Reach Catwoman\'s room in Episode 3',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 2],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 5],
  ),
});

set.addAchievement({
  id: 161445,
  badge: '181478',
  title: 'Catwalk',
  description: 'Defeat Catwoman in Episode 3',
  points: 10,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 2],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 7],
  ),
});

set.addAchievement({
  id: 161446,
  badge: '181479',
  title: 'Pretty Poison',
  description: 'Confront Poison Ivy inside Gotham\'s Greenhouse in Episode 3',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 2],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 12],
  ),
});

set.addAchievement({
  id: 161448,
  badge: '181481',
  title: 'Episode 3: The Green Menace',
  description: 'Foil Poison Ivy\'s plot in Gotham City and clear Episode 3',
  points: 10,
  type: 'progression',
  conditions: $(['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 3]),
});

set.addAchievement({
  id: 161450,
  badge: '181483',
  title: 'Escaping the Riddler\'s Maze',
  description: 'Escape the Riddler\'s Maze in Episode 4',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 3],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 2],
  ),
});

set.addAchievement({
  id: 161451,
  badge: '181484',
  title: 'Riddler\'s Reform',
  description: 'Reach the Riddler\'s room in Episode 4',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 3],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 4],
  ),
});

set.addAchievement({
  id: 161453,
  badge: '181486',
  title: 'What Is Reality?',
  description: 'Defeat the Riddler in Episode 4',
  points: 10,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 3],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 5],
  ),
});

set.addAchievement({
  id: 161454,
  badge: '181487',
  title: 'Fifteen Seconds to Spare',
  description: 'Escape the Penguin\'s Launchpad with 15 seconds remaining (Stage Select allowed)',
  points: 25,
  conditions: $(
    ['',        'Mem', '8bit', 0xe8cb, '=',  'Value', '', 144, 1],
    ['',        'Mem', '8bit', 0xe8cb, '>=', 'Value', '', 21],
    ['ResetIf', 'Mem', '8bit', 0xe8cb, '<',  'Value', '', 21],
    ['',        'Mem', '8bit', 0xffde, '=',  'Value', '', 3],
    ['ResetIf', 'Mem', '8bit', 0xffde, '!=', 'Value', '', 3],
    ['',        'Mem', '8bit', 0xe8bf, '=',  'Value', '', 3],
    ['ResetIf', 'Mem', '8bit', 0xe8bf, '>',  'Value', '', 3],
    ['ResetIf', 'Mem', '8bit', 0xe8bf, '<',  'Value', '', 0],
    ['ResetIf', 'Mem', '8bit', 0xffdf, '=',  'Value', '', 8],
    ['ResetIf', 'Mem', '8bit', 0xe000, '!=', 'Value', '', 2],
  ),
});

set.addAchievement({
  id: 161455,
  badge: '181488',
  title: 'Time to Split',
  description: 'Leave Robin at the Batplane and pursue the Penguin in Episode 4',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xe000, '=', 'Value', '', 1],
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 3],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 8],
  ),
});

set.addAchievement({
  id: 161456,
  badge: '181489',
  title: 'Birds of a Feather',
  description: 'Reach the Penguin\'s room in Episode 4',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 3],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 10],
  ),
});

set.addAchievement({
  id: 161458,
  badge: '181491',
  title: 'Episode 4: Bank Robbing In a Gas',
  description: 'Foil the Penguin\'s plot in Gotham City and clear Episode 4',
  points: 10,
  type: 'progression',
  conditions: $(['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 4]),
});

set.addAchievement({
  id: 161460,
  badge: '181493',
  title: 'Be a Clown',
  description: 'Confront the Joker at Gotham\'s Park in Episode 5',
  points: 5,
  conditions: $(
    ['', 'Mem', '8bit', 0xffde, '=', 'Value', '', 4],
    ['', 'Mem', '8bit', 0xffdf, '=', 'Value', '', 1],
  ),
});

set.addAchievement({
  id: 161462,
  badge: '181495',
  title: 'Episode 5: The Joker\'s Last Laugh?',
  description: 'Clear Episode 5 and unlock Stage Select for beating the game.',
  points: 25,
  type: 'win_condition',
  conditions: $(
    ['',        'Mem',   '8bit', 0xffde, '=', 'Value', '', 4],
    ['',        'Mem',   '8bit', 0xffdf, '=', 'Value', '', 1],
    ['',        'Mem',   '8bit', 0xe720, '=', 'Value', '', 0],
    ['',        'Delta', '8bit', 0xe720, '>', 'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit', 0xe020, '=', 'Value', '', 0],
  ),
});

set.addAchievement({
  id: 161432,
  badge: '181465',
  title: 'Joker\'s Favor',
  description: 'Defeat the Joker without taking damage in Episode 1 (Stage Select allowed)',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem',   '8bit', 0xffde, '=', 'Value', '',     0],
    ['AndNext', 'Mem',   '8bit', 0xffdf, '=', 'Value', '',     5],
    ['AndNext', 'Delta', '8bit', 0xc800, '=', 'Value', '',     0],
    ['',        'Mem',   '8bit', 0xc800, '=', 'Value', '',     17,     1],
    ['ResetIf', 'Mem',   '8bit', 0xc020, '<', 'Delta', '8bit', 0xc020],
    ['ResetIf', 'Mem',   '8bit', 0xc000, '=', 'Value', '',     0],
    ['Trigger', 'Delta', '8bit', 0xc820, '>', 'Value', '',     0],
    ['Trigger', 'Mem',   '8bit', 0xc820, '=', 'Value', '',     0],
  ),
});

set.addAchievement({
  id: 161437,
  badge: '181470',
  title: 'Fear of Victory',
  description: 'Defeat the Scarecrow without taking damage in Episode 2 (Stage Select allowed)',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem',   '8bit', 0xffde, '=', 'Value', '',     1],
    ['AndNext', 'Mem',   '8bit', 0xffdf, '=', 'Value', '',     4],
    ['AndNext', 'Delta', '8bit', 0xc800, '=', 'Value', '',     0],
    ['',        'Mem',   '8bit', 0xc800, '=', 'Value', '',     34,     1],
    ['ResetIf', 'Mem',   '8bit', 0xc020, '<', 'Delta', '8bit', 0xc020],
    ['ResetIf', 'Mem',   '8bit', 0xc000, '=', 'Value', '',     0],
    ['Trigger', 'Delta', '8bit', 0xc820, '>', 'Value', '',     0],
    ['Trigger', 'Mem',   '8bit', 0xc820, '=', 'Value', '',     0],
  ),
});

set.addAchievement({
  id: 161440,
  badge: '181473',
  title: 'Deep Freeze',
  description: 'Defeat Mr. Freeze without taking damage in Episode 2 (Stage Select allowed)',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem',   '8bit', 0xffde, '=', 'Value', '',     1],
    ['AndNext', 'Mem',   '8bit', 0xffdf, '=', 'Value', '',     10],
    ['AndNext', 'Delta', '8bit', 0xc800, '=', 'Value', '',     0],
    ['',        'Mem',   '8bit', 0xc800, '=', 'Value', '',     35,     1],
    ['ResetIf', 'Mem',   '8bit', 0xc020, '<', 'Delta', '8bit', 0xc020],
    ['ResetIf', 'Mem',   '8bit', 0xc000, '=', 'Value', '',     0],
    ['Trigger', 'Delta', '8bit', 0xc820, '>', 'Value', '',     0],
    ['Trigger', 'Mem',   '8bit', 0xc820, '=', 'Value', '',     0],
  ),
});

set.addAchievement({
  id: 161444,
  badge: '181477',
  title: 'Cat Scratch Fever',
  description: 'Defeat Catwoman without taking damage in Episode 3 (Stage Select allowed)',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem',   '8bit', 0xffde, '=', 'Value', '',     2],
    ['AndNext', 'Mem',   '8bit', 0xffdf, '=', 'Value', '',     5],
    ['AndNext', 'Delta', '8bit', 0xc700, '=', 'Value', '',     0],
    ['',        'Mem',   '8bit', 0xc700, '=', 'Value', '',     49,     1],
    ['ResetIf', 'Mem',   '8bit', 0xc020, '<', 'Delta', '8bit', 0xc020],
    ['ResetIf', 'Mem',   '8bit', 0xc000, '=', 'Value', '',     0],
    ['Trigger', 'Delta', '8bit', 0xc720, '>', 'Value', '',     0],
    ['Trigger', 'Mem',   '8bit', 0xc720, '=', 'Value', '',     0],
  ),
});

set.addAchievement({
  id: 161447,
  badge: '181480',
  title: 'House & Garden',
  description: 'Defeat Poison Ivy without taking damage in Episode 3 (Stage Select allowed)',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem',   '8bit', 0xffde, '=', 'Value', '',     2],
    ['AndNext', 'Mem',   '8bit', 0xffdf, '=', 'Value', '',     12],
    ['AndNext', 'Delta', '8bit', 0xc800, '=', 'Value', '',     0],
    ['',        'Mem',   '8bit', 0xc800, '=', 'Value', '',     65,     1],
    ['ResetIf', 'Mem',   '8bit', 0xc020, '<', 'Delta', '8bit', 0xc020],
    ['ResetIf', 'Mem',   '8bit', 0xc000, '=', 'Value', '',     0],
    ['Trigger', 'Delta', '8bit', 0xc820, '>', 'Value', '',     0],
    ['Trigger', 'Mem',   '8bit', 0xc820, '=', 'Value', '',     0],
  ),
});

set.addAchievement({
  id: 161452,
  badge: '181485',
  title: 'If You\'re So Smart, Why Aren\'t You Rich?',
  description: 'Defeat the Riddler without taking damage (Stage Select allowed)',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem',   '8bit', 0xffde, '=', 'Value', '',     3],
    ['AndNext', 'Mem',   '8bit', 0xffdf, '=', 'Value', '',     4],
    ['AndNext', 'Delta', '8bit', 0xc500, '=', 'Value', '',     0],
    ['',        'Mem',   '8bit', 0xc500, '=', 'Value', '',     81,     1],
    ['ResetIf', 'Mem',   '8bit', 0xc020, '<', 'Delta', '8bit', 0xc020],
    ['ResetIf', 'Mem',   '8bit', 0xc000, '=', 'Value', '',     0],
    ['Trigger', 'Delta', '8bit', 0xc520, '>', 'Value', '',     0],
    ['Trigger', 'Mem',   '8bit', 0xc520, '=', 'Value', '',     0],
  ),
});

set.addAchievement({
  id: 161457,
  badge: '181490',
  title: 'I\'ve Got Batman in My Basement',
  description: 'Defeat the Penguin without taking damage (Stage Select allowed)',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem',   '8bit', 0xffde, '=', 'Value', '',     3],
    ['AndNext', 'Mem',   '8bit', 0xffdf, '=', 'Value', '',     10],
    ['AndNext', 'Delta', '8bit', 0xc800, '=', 'Value', '',     0],
    ['',        'Mem',   '8bit', 0xc800, '=', 'Value', '',     85,     1],
    ['ResetIf', 'Mem',   '8bit', 0xc020, '<', 'Delta', '8bit', 0xc020],
    ['ResetIf', 'Mem',   '8bit', 0xc000, '=', 'Value', '',     0],
    ['Trigger', 'Delta', '8bit', 0xc820, '>', 'Value', '',     0],
    ['Trigger', 'Mem',   '8bit', 0xc820, '=', 'Value', '',     0],
  ),
});

set.addAchievement({
  id: 161461,
  badge: '181494',
  title: 'Terror in the Sky',
  description: 'Defeat the Joker\'s Robot without taking damage (Stage Select allowed)',
  points: 10,
  conditions: $(
    ['AndNext', 'Mem',   '8bit', 0xffde, '=', 'Value', '',     4],
    ['AndNext', 'Mem',   '8bit', 0xffdf, '=', 'Value', '',     1],
    ['AndNext', 'Delta', '8bit', 0xc700, '=', 'Value', '',     0],
    ['',        'Mem',   '8bit', 0xc700, '=', 'Value', '',     22,     1],
    ['ResetIf', 'Mem',   '8bit', 0xc020, '<', 'Delta', '8bit', 0xc020],
    ['ResetIf', 'Mem',   '8bit', 0xc000, '=', 'Value', '',     0],
    ['Trigger', 'Delta', '8bit', 0xc720, '>', 'Value', '',     0],
    ['Trigger', 'Mem',   '8bit', 0xc720, '=', 'Value', '',     0],
  ),
});

set.addAchievement({
  id: 161434,
  badge: '181467',
  title: 'No Laughing Matter',
  description: 'Foil the Joker\'s plot in Gotham City and clear Episode 1 on Hard',
  points: 10,
  conditions: $(
    ['',        'Mem',   '8bit', 0xe728, '=',  'Value', '', 2],
    ['',        'Delta', '8bit', 0xe820, '>',  'Value', '', 0],
    ['',        'Mem',   '8bit', 0xe820, '=',  'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit', 0xffde, '!=', 'Value', '', 0],
    ['',        'Mem',   '8bit', 0xffdf, '=',  'Value', '', 5],
  ),
});

set.addAchievement({
  id: 161442,
  badge: '181475',
  title: 'Ice to See You',
  description: 'Foil Mr. Freeze\'s plot in Gotham City and clear Episode 2 on Hard',
  points: 10,
  conditions: $(
    ['',        'Mem',   '8bit', 0xe728, '=',  'Value', '', 2],
    ['',        'Delta', '8bit', 0xe820, '>',  'Value', '', 0],
    ['',        'Mem',   '8bit', 0xe820, '=',  'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit', 0xffde, '!=', 'Value', '', 1],
    ['',        'Mem',   '8bit', 0xffdf, '=',  'Value', '', 10],
  ),
});

set.addAchievement({
  id: 161449,
  badge: '181482',
  title: 'Green Thumb, Black Heart',
  description: 'Foil Poison Ivy\'s plot in Gotham City and clear Episode 3 on Hard',
  points: 10,
  conditions: $(
    ['',        'Mem',   '8bit', 0xe728, '=',  'Value', '', 2],
    ['',        'Delta', '8bit', 0xe820, '>',  'Value', '', 0],
    ['',        'Mem',   '8bit', 0xe820, '=',  'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit', 0xffde, '!=', 'Value', '', 2],
    ['',        'Mem',   '8bit', 0xffdf, '=',  'Value', '', 12],
  ),
});

set.addAchievement({
  id: 161459,
  badge: '181492',
  title: 'Penguin\'s Final Offer',
  description: 'Foil the Penguin\'s plot in Gotham City and clear Episode 4 on Hard ',
  points: 10,
  conditions: $(
    ['',        'Mem',   '8bit', 0xe728, '=',  'Value', '', 2],
    ['',        'Delta', '8bit', 0xe820, '>',  'Value', '', 0],
    ['',        'Mem',   '8bit', 0xe820, '=',  'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit', 0xffde, '!=', 'Value', '', 3],
    ['',        'Mem',   '8bit', 0xffdf, '=',  'Value', '', 10],
  ),
});

set.addAchievement({
  id: 161463,
  badge: '181496',
  title: 'Making a Joke out of the Joker',
  description: 'Foil the Joker\'s plot again in Gotham City and clear Episode 5 on Hard',
  points: 50,
  conditions: $(
    ['',        'Mem',   '8bit', 0xffde, '=', 'Value', '', 4],
    ['',        'Mem',   '8bit', 0xffdf, '=', 'Value', '', 1],
    ['',        'Mem',   '8bit', 0xe720, '=', 'Value', '', 0],
    ['',        'Delta', '8bit', 0xe720, '>', 'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit', 0xe020, '=', 'Value', '', 0],
    ['',        'Mem',   '8bit', 0xe728, '=', 'Value', '', 2],
  ),
});

set.addAchievement({
  id: 161464,
  badge: '181497',
  title: 'I Am the Night',
  description: 'Clear the game on any difficulty without using a continue',
  points: 50,
  conditions: $(
    ['',        'Mem',   '8bit', 0xffde, '=',  'Value', '', 4],
    ['',        'Mem',   '8bit', 0xffdf, '=',  'Value', '', 1],
    ['',        'Mem',   '8bit', 0xe720, '=',  'Value', '', 0],
    ['',        'Delta', '8bit', 0xe720, '>',  'Value', '', 0],
    ['ResetIf', 'Mem',   '8bit', 0xe8ce, '!=', 'Value', '', 0],
    ['',        'Mem',   '8bit', 0xffde, '=',  'Value', '', 3, 1],
    ['',        'Mem',   '8bit', 0xffde, '=',  'Value', '', 2, 1],
    ['',        'Mem',   '8bit', 0xffde, '=',  'Value', '', 1, 1],
    ['',        'Mem',   '8bit', 0xffde, '=',  'Value', '', 0, 1],
  ),
});

export default set;
