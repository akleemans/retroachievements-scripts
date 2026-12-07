import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 2462, title: 'The Incredible Crash Dummies'});

const passwordDay = 0xc006;
const passwordDifficulty = 0xc007;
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
// Difficulty after the Very Hard week
const weeksCompleted = 0x04;
const dayOne = 0x00;
const dayFive = 0x04;

const soundTest = 0x10;
const twoPlayers = 0x01;

const titleSong = 0x01;
const stagePreviewSong = 0x02;
const dayResultsSong = 0x04;
const bonusResultsSong = 0x05;
const gameOverSong = 0x0d;
// Indexed by day (0 = Day One)
const daySong = [0x08, 0x09, 0x0a, 0x0b, 0x0c];

set.addAchievement({
  id: 626153,
  badge: '711944',
  title: 'Training Complete',
  description: 'Complete an entire week on Easy',
  points: 5,
  type: 'progression',
  conditions: $(
    ['', 'Mem', '8bit', passwordDay,        '=', 'Value', '',     dayOne],
    ['', 'Mem', '8bit', passwordDifficulty, '=', 'Value', '',     easy],
    ['', 'Mem', '8bit', difficulty,         '>', 'Delta', '8bit', difficulty],
    ['', 'Mem', '8bit', difficulty,         '=', 'Value', '',     ok],
  ),
});

set.addAchievement({
  id: 626154,
  badge: '711945',
  title: 'Incredible Trainee',
  description: 'Complete an entire week on Easy without dying',
  points: 5,
  conditions: {
    core: $(
      ['',        'Mem', '8bit', menu,        '!=', 'Value', '',     soundTest],
      ['',        'Mem', '8bit', playerMode,  '!=', 'Value', '',     twoPlayers],
      ['',        'Mem', '8bit', passwordDay, '=',  'Value', '',     dayOne],
      ['Trigger', 'Mem', '8bit', difficulty,  '>',  'Delta', '8bit', difficulty],
      ['PauseIf', 'Mem', '8bit', difficulty,  '!=', 'Value', '',     easy,             2],
      ['',        'Mem', '8bit', difficulty,  '=',  'Value', '',     easy,             1],
      ['',        'Mem', '8bit', song,        '=',  'Value', '',     stagePreviewSong, 1],
      ['PauseIf', 'Mem', '8bit', lives,       '<',  'Delta', '8bit', lives,            1],
    ),
    alt1: $(['ResetIf', 'Mem', '8bit', song, '=', 'Value', '', titleSong]),
    alt2: $(['', 'Prior', '8bit', day, '=', 'Value', '', dayFive]),
  },
});

set.addAchievement({
  id: 626155,
  badge: '711946',
  title: 'Daily Grind',
  description: 'Complete an entire week on Ok',
  points: 5,
  type: 'progression',
  conditions: $(
    ['', 'Mem', '8bit', passwordDay,        '=',  'Value', '',     dayOne],
    ['', 'Mem', '8bit', passwordDifficulty, '!=', 'Value', '',     hard],
    ['', 'Mem', '8bit', difficulty,         '>',  'Delta', '8bit', difficulty],
    ['', 'Mem', '8bit', difficulty,         '=',  'Value', '',     hard],
  ),
});

set.addAchievement({
  id: 626156,
  badge: '711947',
  title: 'Incredible Worker',
  description: 'Complete an entire week on Ok without dying',
  points: 10,
  conditions: {
    core: $(
      ['',        'Mem', '8bit', playerMode,  '!=', 'Value', '',     twoPlayers],
      ['',        'Mem', '8bit', passwordDay, '=',  'Value', '',     dayOne],
      ['Trigger', 'Mem', '8bit', difficulty,  '>',  'Delta', '8bit', difficulty],
      ['PauseIf', 'Mem', '8bit', difficulty,  '!=', 'Value', '',     ok,         2],
      ['',        'Mem', '8bit', difficulty,  '=',  'Value', '',     ok,         1],
      ['PauseIf', 'Mem', '8bit', lives,       '<',  'Delta', '8bit', lives,      1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', song,       '=', 'Value', '',     titleSong],
      ['AndNext', 'Mem', '8bit', difficulty, '=', 'Value', '',     ok],
      ['ResetIf', 'Mem', '8bit', difficulty, '>', 'Delta', '8bit', difficulty],
    ),
    alt2: $(['', 'Prior', '8bit', day, '=', 'Value', '', dayFive]),
  },
});

set.addAchievement({
  id: 626157,
  badge: '711948',
  title: 'Performance Review',
  description: 'Complete an entire week on Hard',
  points: 10,
  type: 'progression',
  conditions: $(
    ['', 'Mem', '8bit', passwordDay,        '=',  'Value', '',     dayOne],
    ['', 'Mem', '8bit', passwordDifficulty, '!=', 'Value', '',     veryHard],
    ['', 'Mem', '8bit', difficulty,         '>',  'Delta', '8bit', difficulty],
    ['', 'Mem', '8bit', difficulty,         '=',  'Value', '',     veryHard],
  ),
});

set.addAchievement({
  id: 626158,
  badge: '711949',
  title: 'Incredible Vice President',
  description: 'Complete an entire week on Hard without dying',
  points: 10,
  conditions: {
    core: $(
      ['',        'Mem', '8bit', playerMode,  '!=', 'Value', '',     twoPlayers],
      ['',        'Mem', '8bit', passwordDay, '=',  'Value', '',     dayOne],
      ['Trigger', 'Mem', '8bit', difficulty,  '>',  'Delta', '8bit', difficulty],
      ['PauseIf', 'Mem', '8bit', difficulty,  '!=', 'Value', '',     hard,       2],
      ['',        'Mem', '8bit', difficulty,  '=',  'Value', '',     hard,       1],
      ['PauseIf', 'Mem', '8bit', lives,       '<',  'Delta', '8bit', lives,      1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', song,       '=', 'Value', '',     titleSong],
      ['AndNext', 'Mem', '8bit', difficulty, '=', 'Value', '',     hard],
      ['ResetIf', 'Mem', '8bit', difficulty, '>', 'Delta', '8bit', difficulty],
    ),
    alt2: $(['', 'Prior', '8bit', day, '=', 'Value', '', dayFive]),
  },
});

set.addAchievement({
  id: 626159,
  badge: '711950',
  title: 'Shareholder Meeting',
  description: 'Complete an entire week on Very Hard',
  points: 10,
  type: 'progression',
  conditions: $(
    ['', 'Mem', '8bit', passwordDay, '=', 'Value', '',     dayOne],
    ['', 'Mem', '8bit', difficulty,  '>', 'Delta', '8bit', difficulty],
    ['', 'Mem', '8bit', difficulty,  '=', 'Value', '',     weeksCompleted],
  ),
});

set.addAchievement({
  id: 626160,
  badge: '711951',
  title: 'Incredible CEO',
  description: 'Complete an entire week on Very Hard without dying',
  points: 25,
  conditions: {
    core: $(
      ['',        'Mem', '8bit', playerMode,  '!=', 'Value', '',     twoPlayers],
      ['',        'Mem', '8bit', passwordDay, '=',  'Value', '',     dayOne],
      ['Trigger', 'Mem', '8bit', difficulty,  '>',  'Delta', '8bit', difficulty],
      ['PauseIf', 'Mem', '8bit', difficulty,  '!=', 'Value', '',     veryHard,   2],
      ['',        'Mem', '8bit', difficulty,  '=',  'Value', '',     veryHard,   1],
      ['PauseIf', 'Mem', '8bit', lives,       '<',  'Delta', '8bit', lives,      1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', song,       '=', 'Value', '',     titleSong],
      ['AndNext', 'Mem', '8bit', difficulty, '=', 'Value', '',     veryHard],
      ['ResetIf', 'Mem', '8bit', difficulty, '>', 'Delta', '8bit', difficulty],
    ),
    alt2: $(['', 'Prior', '8bit', day, '=', 'Value', '', dayFive]),
  },
});

set.addAchievement({
  id: 626147,
  badge: '711952',
  title: 'Employee of the Month',
  description: 'Complete four straight weeks of work and beat the game',
  points: 25,
  type: 'win_condition',
  conditions: $(
    ['',       'Mem',   '8bit', menu,               '!=', 'Value', '',     soundTest],
    ['OrNext', 'Prior', '8bit', song,               '=',  'Value', '',     dayResultsSong],
    ['',       'Prior', '8bit', song,               '=',  'Value', '',     bonusResultsSong],
    ['',       'Mem',   '8bit', song,               '=',  'Value', '',     gameOverSong],
    ['',       'Mem',   '8bit', passwordDay,        '=',  'Value', '',     dayOne],
    ['',       'Mem',   '8bit', passwordDifficulty, '=',  'Value', '',     easy],
    ['',       'Mem',   '8bit', difficulty,         '=',  'Value', '',     weeksCompleted],
    ['',       'Mem',   '8bit', savingsDollars,     '>',  'Value', '',     10],
    ['',       'Mem',   '8bit', song,               '>',  'Delta', '8bit', song],
    ['',       'Mem',   '8bit', playerMode,         '!=', 'Value', '',     twoPlayers],
  ),
});

set.addAchievement({
  id: 626141,
  badge: '711908',
  title: 'The Bare Minimum',
  description: 'Earn $4.25 in savings, minimum wage in 1992',
  points: 1,
  conditions: {
    core: $(
      ['', 'Mem', '8bit', savingsDollars, '>=', 'Value', '',     0x04],
      ['', 'Mem', '8bit', savingsCents,   '>=', 'Value', '',     0x25],
      ['', 'Mem', '8bit', savingsCents,   '>',  'Delta', '8bit', savingsCents],
    ),
    alt1: $(['', 'Mem', '8bit', song, '=', 'Value', '', dayResultsSong]),
    alt2: $(['', 'Mem', '8bit', song, '=', 'Value', '', bonusResultsSong]),
  },
});

set.addAchievement({
  id: 626150,
  badge: '711937',
  title: 'Lunch Break',
  description: 'Earn $20 in savings',
  points: 2,
  conditions: {
    core: $(
      ['', 'Mem', '8bit', savingsDollars, '>=', 'Value', '',     0x20],
      ['', 'Mem', '8bit', savingsDollars, '>',  'Delta', '8bit', savingsDollars],
    ),
    alt1: $(['', 'Mem', '8bit', song, '=', 'Value', '', dayResultsSong]),
    alt2: $(['', 'Mem', '8bit', song, '=', 'Value', '', bonusResultsSong]),
  },
});

set.addAchievement({
  id: 626151,
  badge: '711942',
  title: 'Top Performer',
  description: 'Earn $50 in savings',
  points: 5,
  conditions: {
    core: $(
      ['', 'Mem', '8bit', savingsDollars, '>=', 'Value', '',     0x50],
      ['', 'Mem', '8bit', savingsDollars, '>',  'Delta', '8bit', savingsDollars],
    ),
    alt1: $(['', 'Mem', '8bit', song, '=', 'Value', '', dayResultsSong]),
    alt2: $(['', 'Mem', '8bit', song, '=', 'Value', '', bonusResultsSong]),
  },
});

set.addAchievement({
  id: 626152,
  badge: '711943',
  title: 'Going Above and Beyond',
  description: 'Earn an impressive $100 in savings',
  points: 10,
  conditions: {
    core: $(
      ['', 'Mem', '8bit', savingsHundreds, '>=', 'Value', '',     1],
      ['', 'Mem', '8bit', savingsHundreds, '>',  'Delta', '8bit', savingsHundreds],
    ),
    alt1: $(['', 'Mem', '8bit', song, '=', 'Value', '', dayResultsSong]),
    alt2: $(['', 'Mem', '8bit', song, '=', 'Value', '', bonusResultsSong]),
  },
});

set.addAchievement({
  id: 626161,
  badge: '711953',
  title: 'Skyfall Specialist',
  description: 'On Day One, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', difficulty, '!=', 'Value', '',     easy],
    ['', 'Prior', '8bit', song, '=',  'Value', '',     daySong[0]],
    ['', 'Mem', '8bit', song,       '=',  'Value', '',     bonusResultsSong],
    ['', 'Mem', '8bit', song,       '<',  'Delta', '8bit', song],
    ['', 'Mem', '8bit', playerMode, '!=', 'Value', '',     twoPlayers],
  ),
});

set.addAchievement({
  id: 626162,
  badge: '711954',
  title: 'Distinguished Driver',
  description: 'On Day Two, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', difficulty, '!=', 'Value', '',     easy],
    ['', 'Prior', '8bit', song, '=',  'Value', '',     daySong[1]],
    ['', 'Mem', '8bit', song,       '=',  'Value', '',     bonusResultsSong],
    ['', 'Mem', '8bit', song,       '<',  'Delta', '8bit', song],
    ['', 'Mem', '8bit', playerMode, '!=', 'Value', '',     twoPlayers],
  ),
});

set.addAchievement({
  id: 626163,
  badge: '711955',
  title: 'Snowman Slayer',
  description: 'On Day Three, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', difficulty, '!=', 'Value', '',     easy],
    ['', 'Prior', '8bit', song, '=',  'Value', '',     daySong[2]],
    ['', 'Mem', '8bit', song,       '=',  'Value', '',     bonusResultsSong],
    ['', 'Mem', '8bit', song,       '<',  'Delta', '8bit', song],
    ['', 'Mem', '8bit', playerMode, '!=', 'Value', '',     twoPlayers],
  ),
});

set.addAchievement({
  id: 626164,
  badge: '711956',
  title: 'Blue-Ribbon Bomb Blower',
  description: 'On Day Four, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', difficulty, '!=', 'Value', '',     easy],
    ['', 'Prior', '8bit', song, '=',  'Value', '',     daySong[3]],
    ['', 'Mem', '8bit', song,       '=',  'Value', '',     bonusResultsSong],
    ['', 'Mem', '8bit', song,       '<',  'Delta', '8bit', song],
    ['', 'Mem', '8bit', playerMode, '!=', 'Value', '',     twoPlayers],
  ),
});

set.addAchievement({
  id: 626165,
  badge: '711957',
  title: 'Rad Rocketeer',
  description: 'On Day Five, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', difficulty, '!=', 'Value', '',     easy],
    ['', 'Prior', '8bit', song, '=',  'Value', '',     daySong[4]],
    ['', 'Mem', '8bit', song,       '=',  'Value', '',     bonusResultsSong],
    ['', 'Mem', '8bit', song,       '<',  'Delta', '8bit', song],
    ['', 'Mem', '8bit', playerMode, '!=', 'Value', '',     twoPlayers],
  ),
});

set.addAchievement({
  id: 626148,
  badge: '711958',
  title: 'Longevity for Dummies',
  description: 'Collect a 1up and then finish the day',
  points: 2,
  conditions: {
    core: $(
      ['PauseIf', 'Mem', '8bit', song,  '=', 'Value', '',     titleSong],
      ['',        'Mem', '8bit', lives, '>', 'Delta', '8bit', lives,     1],
      ['ResetIf', 'Mem', '8bit', lives, '<', 'Delta', '8bit', lives],
    ),
    alt1: $(['', 'Mem', '8bit', song, '=', 'Value', '', dayResultsSong]),
    alt2: $(['', 'Mem', '8bit', song, '=', 'Value', '', bonusResultsSong]),
  },
});

set.addAchievement({
  id: 626149,
  badge: '711959',
  title: 'Incredible Crash Kitties',
  description: 'Have 9 lives',
  points: 10,
  conditions: $(
    ['', 'Mem', '8bit', song,  '!=', 'Value', '',     titleSong],
    ['', 'Mem', '8bit', lives, '>',  'Delta', '8bit', lives],
    ['', 'Mem', '8bit', lives, '=',  'Value', '',     9],
  ),
});

set.addLeaderboard({
  id: 168030,
  title: 'The Incredibles',
  description: 'Overall High Score',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['', 'Mem',   '8bit', song,  '=', 'Value', '',     gameOverSong],
      ['', 'Prior', '8bit', lives, '>', 'Value', '',     0],
      ['', 'Mem',   '8bit', song,  '>', 'Delta', '8bit', song],
    ),
    cancel: $(['', 'Mem', '8bit', song, '=', 'Value', '', titleSong]),
    submit: '1=1',
    value: $(
      ['AddSource', 'BCD', '8bit', savingsHundreds, '*', 'Value', '', 10000],
      ['AddSource', 'BCD', '8bit', savingsDollars,  '*', 'Value', '', 100],
      ['Measured',  'BCD', '8bit', savingsCents],
    ),
  },
});


const dayNames = ['One', 'Two', 'Three', 'Four', 'Five'];
const difficultyNames = ['Easy', 'Ok', 'Hard', 'Very Hard'];

// Pay plus time bonus (1 cent per second left), doubled on the bonus results screen
const dayPayLeaderboard = (id, dayIndex, difficultyIndex) => set.addLeaderboard({
  id,
  title: `Day ${dayNames[dayIndex]} [${difficultyNames[difficultyIndex]}]`,
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem', '8bit', song, '=', 'Value', '', dayResultsSong],
      ['',       'Mem', '8bit', song, '=', 'Value', '', bonusResultsSong],
      ['',       'Prior', '8bit', song,       '=', 'Value', '',     daySong[dayIndex]],
      ['', 'Mem', '8bit', day,        '=', 'Value', '',     dayIndex],
      ['', 'Mem', '8bit', difficulty, '=', 'Value', '',     difficultyIndex],
      ['', 'Mem', '8bit', song,       '<', 'Delta', '8bit', song],
    ),
    cancel: $(['', 'Mem', '8bit', song, '=', 'Value', '', titleSong]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', song,       '=', 'Value', '', dayResultsSong],
        ['AddSource',  'BCD', '8bit', payCents],
        ['AddSource',  'BCD', '8bit', payDollars, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', timer],
      ),
      alt2: $(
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
