import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 2567, title: 'Batman: The Animated Series'});

const character = 0xc000;
const playerState = 0xc002;
const health = 0xc020;
const batarangs = 0xc021;
const launchpadTimer = 0xc8cb;
const continuesUsed = 0xc8ce;
const gameState = 0xdb20;
const difficulty = 0xffdd;
const episode = 0xffde;
const substage = 0xffdf;

const robin = 0x02;
const grapplingHook = 0x05;
const titleScreen = 0x03;
const inGame = 0x06;
const hard = 0x01;

// Enemy slot: ID at slot, health at slot + 0x20
const joker = {episode: 0, substage: 0x05, slot: 0xc800, id: 0x11};
const scarecrow = {episode: 1, substage: 0x04, slot: 0xc800, id: 0x22};
const mrFreeze = {episode: 1, substage: 0x0a, slot: 0xc800, id: 0x23};
const catwoman = {episode: 2, substage: 0x05, slot: 0xc700, id: 0x31};
const poisonIvy = {episode: 2, substage: 0x0c, slot: 0xc800, id: 0x41};
const riddler = {episode: 3, substage: 0x04, slot: 0xc500, id: 0x51};
const penguin = {episode: 3, substage: 0x0a, slot: 0xc800, id: 0x55};
const jokerRobot = {episode: 4, substage: 0x01, slot: 0xc700, id: 0x16};

const reachSubstage = (ep, sub) => [
  ['', 'Mem',   '8bit', episode,  '=',  'Value', '', ep],
  ['', 'Delta', '8bit', substage, '!=', 'Value', '', sub],
  ['', 'Mem',   '8bit', substage, '=',  'Value', '', sub],
];

// Delta game state excludes the Stage Select start, which writes the episode on the title screen
const clearEpisode = (ep) => [
  ['', 'Delta', '8bit', gameState, '=', 'Value', '', inGame],
  ['', 'Delta', '8bit', episode,   '=', 'Value', '', ep - 1],
  ['', 'Mem',   '8bit', episode,   '=', 'Value', '', ep],
];

// The game only counts the win if the player is still alive
const defeatBoss = (boss) => [
  ['', 'Mem',   '8bit', episode,          '=',  'Value', '', boss.episode],
  ['', 'Mem',   '8bit', substage,         '=',  'Value', '', boss.substage],
  ['', 'Mem',   '8bit', boss.slot,        '=',  'Value', '', boss.id],
  ['', 'Mem',   '8bit', health,           '!=', 'Value', '', 0],
  ['', 'Delta', '8bit', boss.slot + 0x20, '>',  'Value', '', 0],
  ['', 'Mem',   '8bit', boss.slot + 0x20, '=',  'Value', '', 0],
];

// Armed when the boss spawns, reset on any health loss
const defeatBossWithoutDamage = (boss) => $(
  ['AndNext', 'Mem',   '8bit', episode,          '=', 'Value', '',     boss.episode],
  ['AndNext', 'Mem',   '8bit', substage,         '=', 'Value', '',     boss.substage],
  ['AndNext', 'Delta', '8bit', boss.slot,        '=', 'Value', '',     0],
  ['',        'Mem',   '8bit', boss.slot,        '=', 'Value', '',     boss.id,       1],
  ['ResetIf', 'Delta', '8bit', health,           '>', 'Mem',   '8bit', health],
  ['ResetIf', 'Mem',   '8bit', character,        '=', 'Value', '',     0],
  ['',        'Mem',   '8bit', boss.slot,        '=', 'Value', '',     boss.id],
  ['Trigger', 'Delta', '8bit', boss.slot + 0x20, '>', 'Value', '',     0],
  ['Trigger', 'Mem',   '8bit', boss.slot + 0x20, '=', 'Value', '',     0],
);

const defeatBossOnHard = (boss) => $(
  ['', 'Mem', '8bit', difficulty, '=', 'Value', '', hard],
  ...defeatBoss(boss),
);

set.addAchievement({
  id: 161428,
  badge: '181461',
  title: 'Hooked on Phonics',
  description: 'Use the Grappling Hook for the first time',
  points: 1,
  conditions: $(
    ['', 'Mem',   '8bit', character,   '!=', 'Value', '', 0],
    ['', 'Delta', '8bit', playerState, '!=', 'Value', '', grapplingHook],
    ['', 'Mem',   '8bit', playerState, '=',  'Value', '', grapplingHook],
  ),
});

set.addAchievement({
  id: 161429,
  badge: '181462',
  title: 'The Caped Crusader\'s Favorite',
  description: 'Grab your first Batarang',
  points: 1,
  conditions: $(
    ['', 'Mem',   '8bit', character, '!=', 'Value', '',     0],
    ['', 'Delta', '8bit', batarangs, '<',  'Mem',   '8bit', batarangs],
  ),
});

set.addAchievement({
  id: 161430,
  badge: '181463',
  title: 'Prepared for the Night Ahead',
  description: 'Have nine Batarangs',
  points: 2,
  conditions: $(
    ['', 'Mem',   '8bit', character, '!=', 'Value', '', 0],
    ['', 'Delta', '8bit', batarangs, '<',  'Value', '', 9],
    ['', 'Mem',   '8bit', batarangs, '=',  'Value', '', 9],
  ),
});

set.addAchievement({
  id: 161431,
  badge: '181464',
  title: 'Christmas with the Joker',
  description: 'Reach the Joker\'s room in Episode 1',
  points: 2,
  conditions: $(...reachSubstage(joker.episode, joker.substage)),
});

set.addAchievement({
  id: 161433,
  badge: '181466',
  title: 'Episode 1: The Joke\'s On You',
  description: 'Foil the Joker\'s plot in Gotham City and clear Episode 1',
  points: 5,
  type: 'progression',
  conditions: $(...clearEpisode(1)),
});

set.addAchievement({
  id: 161435,
  badge: '181468',
  title: 'The Boy Wonder',
  description: 'Meet up with Robin in Episode 2',
  points: 4,
  conditions: $(
    ['', 'Mem',   '8bit', episode,   '=',  'Value', '', 1],
    ['', 'Delta', '8bit', character, '!=', 'Value', '', robin],
    ['', 'Mem',   '8bit', character, '=',  'Value', '', robin],
  ),
});

set.addAchievement({
  id: 161436,
  badge: '181469',
  title: 'Dreams in Darkness',
  description: 'Reach the Scarecrow\'s room in Episode 2',
  points: 5,
  conditions: $(...reachSubstage(scarecrow.episode, scarecrow.substage)),
});

set.addAchievement({
  id: 161438,
  badge: '181471',
  title: 'Nothing to Fear',
  description: 'Defeat the Scarecrow in Episode 2',
  points: 10,
  conditions: $(...reachSubstage(1, 0x05)),
});

set.addAchievement({
  id: 161439,
  badge: '181472',
  title: 'Heart of Ice',
  description: 'Reach Mr. Freeze\'s room in Episode 2',
  points: 5,
  conditions: $(...reachSubstage(mrFreeze.episode, mrFreeze.substage)),
});

set.addAchievement({
  id: 161441,
  badge: '181474',
  title: 'Episode 2: The Chill of a Lifetime',
  description: 'Foil Mr. Freeze\'s plot in Gotham City and clear Episode 2',
  points: 10,
  type: 'progression',
  conditions: $(...clearEpisode(2)),
});

set.addAchievement({
  id: 161443,
  badge: '181476',
  title: 'The Cat and the Claw',
  description: 'Reach Catwoman\'s room in Episode 3',
  points: 5,
  conditions: $(...reachSubstage(catwoman.episode, catwoman.substage)),
});

set.addAchievement({
  id: 161445,
  badge: '181478',
  title: 'Catwalk',
  description: 'Defeat Catwoman in Episode 3',
  points: 10,
  conditions: $(...reachSubstage(2, 0x07)),
});

set.addAchievement({
  id: 161446,
  badge: '181479',
  title: 'Pretty Poison',
  description: 'Confront Poison Ivy inside Gotham\'s Greenhouse in Episode 3',
  points: 5,
  conditions: $(...reachSubstage(poisonIvy.episode, poisonIvy.substage)),
});

set.addAchievement({
  id: 161448,
  badge: '181481',
  title: 'Episode 3: The Green Menace',
  description: 'Foil Poison Ivy\'s plot in Gotham City and clear Episode 3',
  points: 10,
  type: 'progression',
  conditions: $(...clearEpisode(3)),
});

set.addAchievement({
  id: 161450,
  badge: '181483',
  title: 'Escaping the Riddler\'s Maze',
  description: 'Escape the Riddler\'s Maze in Episode 4',
  points: 5,
  conditions: $(...reachSubstage(3, 0x02)),
});

set.addAchievement({
  id: 161451,
  badge: '181484',
  title: 'Riddler\'s Reform',
  description: 'Reach the Riddler\'s room in Episode 4',
  points: 5,
  conditions: $(...reachSubstage(riddler.episode, riddler.substage)),
});

set.addAchievement({
  id: 161453,
  badge: '181486',
  title: 'What Is Reality?',
  description: 'Defeat the Riddler in Episode 4',
  points: 10,
  conditions: $(...reachSubstage(3, 0x05)),
});

set.addAchievement({
  id: 161454,
  badge: '181487',
  title: 'Fifteen Seconds to Spare',
  description: 'Escape the Penguin\'s Launchpad with 15 or more seconds remaining, Stage Select allowed',
  points: 25,
  conditions: $(
    ['',        'Mem',   '8bit', episode,        '=',  'Value', '', 3],
    // BCD seconds, the timer is only reset on the next frame
    ['',        'Mem',   '8bit', launchpadTimer, '>=', 'Value', '', 0x15],
    ['',        'Delta', '8bit', substage,       '=',  'Value', '', 0x06],
    ['Trigger', 'Mem',   '8bit', substage,       '=',  'Value', '', 0x07],
  ),
});

set.addAchievement({
  id: 161455,
  badge: '181488',
  title: 'Time to Split',
  description: 'Leave Robin at the Batplane and pursue the Penguin in Episode 4',
  points: 5,
  conditions: $(
    ['', 'Mem',   '8bit', episode,  '=', 'Value', '', 3],
    ['', 'Delta', '8bit', substage, '=', 'Value', '', 0x07],
    ['', 'Mem',   '8bit', substage, '=', 'Value', '', 0x08],
  ),
});

set.addAchievement({
  id: 161456,
  badge: '181489',
  title: 'Birds of a Feather',
  description: 'Reach the Penguin\'s room in Episode 4',
  points: 5,
  conditions: $(...reachSubstage(penguin.episode, penguin.substage)),
});

set.addAchievement({
  id: 161458,
  badge: '181491',
  title: 'Episode 4: Bank Robbing in a Gas',
  description: 'Foil the Penguin\'s plot in Gotham City and clear Episode 4',
  points: 10,
  type: 'progression',
  conditions: $(...clearEpisode(4)),
});

set.addAchievement({
  id: 161460,
  badge: '181493',
  title: 'Be a Clown',
  description: 'Confront the Joker at Gotham\'s Park in Episode 5',
  points: 5,
  conditions: $(...reachSubstage(jokerRobot.episode, jokerRobot.substage)),
});

set.addAchievement({
  id: 161462,
  badge: '181495',
  title: 'Episode 5: The Joker\'s Last Laugh?',
  description: 'Clear Episode 5 to beat the game and unlock Stage Select',
  points: 25,
  type: 'win_condition',
  conditions: $(...defeatBoss(jokerRobot)),
});

set.addAchievement({
  id: 161432,
  badge: '181465',
  title: 'Joker\'s Favor',
  description: 'Defeat the Joker without taking damage in Episode 1, Stage Select allowed',
  points: 10,
  conditions: defeatBossWithoutDamage(joker),
});

set.addAchievement({
  id: 161437,
  badge: '181470',
  title: 'Fear of Victory',
  description: 'Defeat the Scarecrow without taking damage in Episode 2, Stage Select allowed',
  points: 10,
  conditions: defeatBossWithoutDamage(scarecrow),
});

set.addAchievement({
  id: 161440,
  badge: '181473',
  title: 'Deep Freeze',
  description: 'Defeat Mr. Freeze without taking damage in Episode 2, Stage Select allowed',
  points: 10,
  conditions: defeatBossWithoutDamage(mrFreeze),
});

set.addAchievement({
  id: 161444,
  badge: '181477',
  title: 'Cat Scratch Fever',
  description: 'Defeat Catwoman without taking damage in Episode 3, Stage Select allowed',
  points: 10,
  conditions: defeatBossWithoutDamage(catwoman),
});

set.addAchievement({
  id: 161447,
  badge: '181480',
  title: 'House & Garden',
  description: 'Defeat Poison Ivy without taking damage in Episode 3, Stage Select allowed',
  points: 10,
  conditions: defeatBossWithoutDamage(poisonIvy),
});

set.addAchievement({
  id: 161452,
  badge: '181485',
  title: 'If You\'re So Smart, Why Aren\'t You Rich?',
  description: 'Defeat the Riddler without taking damage in Episode 4, Stage Select allowed',
  points: 10,
  conditions: defeatBossWithoutDamage(riddler),
});

set.addAchievement({
  id: 161457,
  badge: '181490',
  title: 'I\'ve Got Batman in My Basement',
  description: 'Defeat the Penguin without taking damage in Episode 4, Stage Select allowed',
  points: 10,
  conditions: defeatBossWithoutDamage(penguin),
});

set.addAchievement({
  id: 161461,
  badge: '181494',
  title: 'Terror in the Sky',
  description: 'Defeat the Joker\'s Robot without taking damage in Episode 5, Stage Select allowed',
  points: 10,
  conditions: defeatBossWithoutDamage(jokerRobot),
});

set.addAchievement({
  id: 161434,
  badge: '181467',
  title: 'No Laughing Matter',
  description: 'Foil the Joker\'s plot in Gotham City and clear Episode 1 on Hard',
  points: 10,
  conditions: defeatBossOnHard(joker),
});

set.addAchievement({
  id: 161442,
  badge: '181475',
  title: 'Ice to See You',
  description: 'Foil Mr. Freeze\'s plot in Gotham City and clear Episode 2 on Hard',
  points: 10,
  conditions: defeatBossOnHard(mrFreeze),
});

set.addAchievement({
  id: 161449,
  badge: '181482',
  title: 'Green Thumb, Black Heart',
  description: 'Foil Poison Ivy\'s plot in Gotham City and clear Episode 3 on Hard',
  points: 10,
  conditions: defeatBossOnHard(poisonIvy),
});

set.addAchievement({
  id: 161459,
  badge: '181492',
  title: 'Penguin\'s Final Offer',
  description: 'Foil the Penguin\'s plot in Gotham City and clear Episode 4 on Hard',
  points: 10,
  conditions: defeatBossOnHard(penguin),
});

set.addAchievement({
  id: 161463,
  badge: '181496',
  title: 'Making a Joke out of the Joker',
  description: 'Foil the Joker\'s plot again in Gotham City and clear Episode 5 on Hard',
  points: 50,
  conditions: defeatBossOnHard(jokerRobot),
});

set.addAchievement({
  id: 161464,
  badge: '181497',
  title: 'I Am the Night',
  description: 'Clear all five episodes in one run on any difficulty without using a continue',
  points: 50,
  conditions: $(
    ['ResetIf', 'Mem', '8bit', gameState,     '=',  'Value', '', titleScreen],
    ['ResetIf', 'Mem', '8bit', continuesUsed, '!=', 'Value', '', 0],
    // the run started in Episode 1, the title screen reset clears older runs
    ['',        'Mem', '8bit', episode,       '=',  'Value', '', 0,           1],
    ...defeatBoss(jokerRobot),
  ),
});

export default set;
