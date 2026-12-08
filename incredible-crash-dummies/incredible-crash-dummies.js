import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 2462, title: 'The Incredible Crash Dummies'});

const menu = 0xc036;
const playerMode = 0xc081;
const timer = 0xc084;
const savingsHundreds = 0xc085;
const savingsDollars = 0xc086;
const savingsCents = 0xc087;
const day = 0xc088;
const difficulty = 0xc089;
const lives = 0xc08a;
const payDollars = 0xff99;
const payCents = 0xff9a;
const song = 0xffce;

const easy = 0x00;
const ok = 0x01;
const hard = 0x02;
const veryHard = 0x03;

const soundTest = 0x10;
const twoPlayers = 0x01;

const titleSong = 0x01;
const dayResultsSong = 0x04;
const bonusResultsSong = 0x05;
const gameOverSong = 0x0d;
// Indexed by day (0 = Day One)
const daySong = [0x08, 0x09, 0x0a, 0x0b, 0x0c];

// Savings, day and lives only hold player 1, so everything is 1 player only
const onePlayer = (flag = '') => [flag, 'Mem', '8bit', playerMode, '!=', 'Value', '', twoPlayers];

const onResultsScreen = (flag = '') => [
  ['OrNext', 'Mem', '8bit', song, '=', 'Value', '', dayResultsSong],
  [flag,     'Mem', '8bit', song, '=', 'Value', '', bonusResultsSong],
];

const inDay = (flag = '') => [
  [flag, 'Mem', '8bit', song, '>=', 'Value', '', daySong[0]],
  [flag, 'Mem', '8bit', song, '<=', 'Value', '', daySong[4]],
];

// Day One of the week was played in this run, a password start included
const playedDayOne = (week) => [
  ['AndNext', 'Mem', '8bit', menu,       '!=', 'Value', '', soundTest],
  ['AndNext', 'Mem', '8bit', difficulty, '=',  'Value', '', week],
  ['',        'Mem', '8bit', song,       '=', 'Value', '', daySong[0], 1],
];

// The game raises the difficulty on the Day Five results screen (0x04 after Very Hard)
const completeWeek = (week, flag = '') => [
  ...onResultsScreen(flag),
  [flag, 'Delta', '8bit', difficulty, '=', 'Value', '', week],
  [flag, 'Mem',   '8bit', difficulty, '=', 'Value', '', week + 1],
];

const resetOnTitle = ['ResetIf', 'Mem', '8bit', song, '=', 'Value', '', titleSong];

const weekConditions = (week) => ({
  core: $(
    onePlayer(),
    ...playedDayOne(week),
    ...completeWeek(week),
  ),
  alt1: $(resetOnTitle),
});

// Lives lost in an earlier week are cleared until this week starts
const weekWithoutDyingConditions = (week) => ({
  core: $(
    onePlayer(),
    ...playedDayOne(week),
    ['PauseIf', 'Delta', '8bit', lives,      '>',  'Mem',   '8bit', lives,      1],
    ...completeWeek(week, 'Trigger'),
  ),
  alt1: $(
    resetOnTitle,
    ['ResetIf', 'Delta', '8bit', difficulty, '!=', 'Value', '', week],
  ),
});

// Savings are BCD $HHDD.CC, read as 24-bit big-endian the raw value orders like the amount
const reachSavings = (amount) => $(
  onePlayer(),
  ...onResultsScreen(),
  ['', 'Delta', '24bitBE', savingsHundreds, '<',  'Value', '', amount],
  ['', 'Mem',   '24bitBE', savingsHundreds, '>=', 'Value', '', amount],
);

const doublePay = (dayIndex) => $(
  onePlayer(),
  ['', 'Mem', '8bit', menu,       '!=', 'Value', '', soundTest],
  ['', 'Mem', '8bit', difficulty, '!=', 'Value', '', easy],
  ['', 'Delta', '8bit', song,       '=',  'Value', '', daySong[dayIndex]],
  ['', 'Mem',   '8bit', song,       '=',  'Value', '', bonusResultsSong],
);

set.addAchievement({
  id: 658672,
  badge: '711944',
  title: 'Training Complete',
  description: 'Complete an entire week on Easy',
  points: 5,
  type: 'progression',
  conditions: weekConditions(easy),
});

set.addAchievement({
  id: 658673,
  badge: '711945',
  title: 'Incredible Trainee',
  description: 'Complete an entire week on Easy without dying',
  points: 5,
  conditions: weekWithoutDyingConditions(easy),
});

set.addAchievement({
  id: 658674,
  badge: '711946',
  title: 'Daily Grind',
  description: 'Complete an entire week on OK',
  points: 5,
  type: 'progression',
  conditions: weekConditions(ok),
});

set.addAchievement({
  id: 658675,
  badge: '711947',
  title: 'Incredible Worker',
  description: 'Complete an entire week on OK without dying',
  points: 10,
  conditions: weekWithoutDyingConditions(ok),
});

set.addAchievement({
  id: 658676,
  badge: '711948',
  title: 'Performance Review',
  description: 'Complete an entire week on Hard',
  points: 10,
  type: 'progression',
  conditions: weekConditions(hard),
});

set.addAchievement({
  id: 658677,
  badge: '711949',
  title: 'Incredible Vice President',
  description: 'Complete an entire week on Hard without dying',
  points: 10,
  conditions: weekWithoutDyingConditions(hard),
});

set.addAchievement({
  id: 658678,
  badge: '711950',
  title: 'Shareholder Meeting',
  description: 'Complete an entire week on Very Hard',
  points: 10,
  type: 'win_condition',
  conditions: weekConditions(veryHard),
});

set.addAchievement({
  id: 658679,
  badge: '711951',
  title: 'Incredible CEO',
  description: 'Complete an entire week on Very Hard without dying',
  points: 25,
  conditions: weekWithoutDyingConditions(veryHard),
});

// A game over or reset passes the title screen, so the Easy Day One hit means four straight weeks
set.addAchievement({
  id: 658680,
  badge: '711952',
  title: 'Employee of the Month',
  description: 'Complete four straight weeks of work and beat the game',
  points: 25,
  conditions: {
    core: $(
      onePlayer(),
      ...playedDayOne(easy),
      ...completeWeek(veryHard),
    ),
    alt1: $(resetOnTitle),
  },
});

set.addAchievement({
  id: 658681,
  badge: '711908',
  title: 'The Bare Minimum',
  description: 'Earn $4.25 in savings, minimum wage in 1992',
  points: 1,
  conditions: reachSavings(0x000425),
});

set.addAchievement({
  id: 658682,
  badge: '711937',
  title: 'Lunch Break',
  description: 'Earn $20 in savings',
  points: 2,
  conditions: reachSavings(0x002000),
});

set.addAchievement({
  id: 658683,
  badge: '711942',
  title: 'Top Performer',
  description: 'Earn $50 in savings',
  points: 5,
  conditions: reachSavings(0x005000),
});

set.addAchievement({
  id: 658684,
  badge: '711943',
  title: 'Going Above and Beyond',
  description: 'Earn an impressive $100 in savings',
  points: 10,
  conditions: reachSavings(0x010000),
});

set.addAchievement({
  id: 658685,
  badge: '711953',
  title: 'Skyfall Specialist',
  description: 'On Day One, earn a Double Pay bonus on OK difficulty or higher',
  points: 3,
  conditions: doublePay(0),
});

set.addAchievement({
  id: 658686,
  badge: '711954',
  title: 'Distinguished Driver',
  description: 'On Day Two, earn a Double Pay bonus on OK difficulty or higher',
  points: 3,
  conditions: doublePay(1),
});

set.addAchievement({
  id: 658687,
  badge: '711955',
  title: 'Snowman Slayer',
  description: 'On Day Three, earn a Double Pay bonus on OK difficulty or higher',
  points: 3,
  conditions: doublePay(2),
});

set.addAchievement({
  id: 658688,
  badge: '711956',
  title: 'Blue-Ribbon Bomb Blower',
  description: 'On Day Four, earn a Double Pay bonus on OK difficulty or higher',
  points: 3,
  conditions: doublePay(3),
});

set.addAchievement({
  id: 658689,
  badge: '711957',
  title: 'Rad Rocketeer',
  description: 'On Day Five, earn a Double Pay bonus on OK difficulty or higher',
  points: 3,
  conditions: doublePay(4),
});

// New games and passwords set the lives on the title screen, outside of a day
set.addAchievement({
  id: 658690,
  badge: '711958',
  title: 'Longevity for Dummies',
  description: 'Collect a 1up and then finish the day',
  points: 2,
  conditions: $(
    ...inDay('AndNext'),
    onePlayer('AndNext'),
    ['',        'Delta', '8bit', lives, '<', 'Mem', '8bit', lives, 1],
    ['ResetIf', 'Delta', '8bit', lives, '>', 'Mem', '8bit', lives],
    ...onResultsScreen(),
  ),
});

set.addAchievement({
  id: 658691,
  badge: '711959',
  title: 'Incredible Crash Kitties',
  description: 'Have 9 lives',
  points: 10,
  conditions: $(
    onePlayer(),
    ...inDay(),
    ['', 'Delta', '8bit', lives, '=', 'Value', '', 8],
    ['', 'Mem',   '8bit', lives, '=', 'Value', '', 9],
  ),
});

const savingsValue = $(
  ['AddSource', 'BCD', '8bit', savingsHundreds, '*', 'Value', '', 10000],
  ['AddSource', 'BCD', '8bit', savingsDollars,  '*', 'Value', '', 100],
  ['Measured',  'BCD', '8bit', savingsCents],
);

// Game over (from a day song) or the ending, the savings are cleared later at the initials entry
set.addLeaderboard({
  id: 168030,
  title: 'Highest Savings',
  description: 'Have the most savings when the game ends',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      onePlayer(),
      ['', 'Mem',   '8bit', menu, '!=', 'Value', '', soundTest],
      ['', 'Delta', '8bit', song, '!=', 'Value', '', gameOverSong],
      ['', 'Mem',   '8bit', song, '=',  'Value', '', gameOverSong],
    ),
    cancel: '0=1',
    submit: '1=1',
    value: savingsValue,
  },
});

const dayNames = ['One', 'Two', 'Three', 'Four', 'Five'];
const difficultyNames = ['Easy', 'OK', 'Hard', 'Very Hard'];

// Pay plus time bonus (1 cent per second left), doubled on the bonus results screen
const dayPayLeaderboard = (id, dayIndex, difficultyIndex) => set.addLeaderboard({
  id,
  title: `Day ${dayNames[dayIndex]} - ${difficultyNames[difficultyIndex]}`,
  description: `Earn the highest pay on Day ${dayNames[dayIndex]} on ${difficultyNames[difficultyIndex]}, time bonus included`,
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      onePlayer(),
      ['', 'Mem', '8bit', menu,       '!=', 'Value', '', soundTest],
      ['', 'Mem', '8bit', difficulty, '=',  'Value', '', difficultyIndex],
      ['', 'Mem', '8bit', day,        '=',  'Value', '', dayIndex],
      ['', 'Delta', '8bit', song,       '=',  'Value', '', daySong[dayIndex]],
      ...onResultsScreen(),
    ),
    cancel: '0=1',
    submit: '1=1',
    value: {
      core: $(
        ['MeasuredIf', 'Mem', '8bit', song,       '=', 'Value', '', dayResultsSong],
        ['AddSource',  'BCD', '8bit', payCents],
        ['AddSource',  'BCD', '8bit', payDollars, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', timer],
      ),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', song,       '=', 'Value', '', bonusResultsSong],
        ['AddSource',  'BCD', '8bit', payCents,   '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', payDollars, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', timer,      '*', 'Value', '', 2],
      ),
    },
  },
});

for (let difficultyIndex = 0; difficultyIndex < difficultyNames.length; difficultyIndex++) {
  for (let dayIndex = 0; dayIndex < dayNames.length; dayIndex++) {
    dayPayLeaderboard(168010 + (difficultyIndex * dayNames.length) + dayIndex, dayIndex, difficultyIndex);
  }
}

export default set;
