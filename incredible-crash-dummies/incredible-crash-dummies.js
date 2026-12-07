import {AchievementSet, define as $} from '@cruncheevos/core';
const set = new AchievementSet({gameId: 2462, title: 'The Incredible Crash Dummies'});

set.addAchievement({
  id: 626153,
  badge: '711944',
  title: 'Training Complete',
  description: 'Complete an entire week on Easy',
  points: 5,
  type: 'progression',
  conditions: $(
    ['', 'Mem', '8bit', 0xc006, '=', 'Value', '',     0],
    ['', 'Mem', '8bit', 0xc007, '=', 'Value', '',     0],
    ['', 'Mem', '8bit', 0xc089, '>', 'Delta', '8bit', 0xc089],
    ['', 'Mem', '8bit', 0xc089, '=', 'Value', '',     1],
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
      ['',        'Mem', '8bit', 0xc036, '!=', 'Value', '',     16],
      ['',        'Mem', '8bit', 0xc081, '!=', 'Value', '',     1],
      ['',        'Mem', '8bit', 0xc006, '=',  'Value', '',     0],
      ['Trigger', 'Mem', '8bit', 0xc089, '>',  'Delta', '8bit', 0xc089],
      ['PauseIf', 'Mem', '8bit', 0xc089, '!=', 'Value', '',     0,      2],
      ['',        'Mem', '8bit', 0xc089, '=',  'Value', '',     0,      1],
      ['',        'Mem', '8bit', 0xffce, '=',  'Value', '',     2,      1],
      ['PauseIf', 'Mem', '8bit', 0xc08a, '<',  'Delta', '8bit', 0xc08a, 1],
    ),
    alt1: $(['ResetIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    alt2: $(['', 'Prior', '8bit', 0xc088, '=', 'Value', '', 4]),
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
    ['', 'Mem', '8bit', 0xc006, '=',  'Value', '',     0],
    ['', 'Mem', '8bit', 0xc007, '!=', 'Value', '',     2],
    ['', 'Mem', '8bit', 0xc089, '>',  'Delta', '8bit', 0xc089],
    ['', 'Mem', '8bit', 0xc089, '=',  'Value', '',     2],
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
      ['',        'Mem', '8bit', 0xc081, '!=', 'Value', '',     1],
      ['',        'Mem', '8bit', 0xc006, '=',  'Value', '',     0],
      ['Trigger', 'Mem', '8bit', 0xc089, '>',  'Delta', '8bit', 0xc089],
      ['PauseIf', 'Mem', '8bit', 0xc089, '!=', 'Value', '',     1,      2],
      ['',        'Mem', '8bit', 0xc089, '=',  'Value', '',     1,      1],
      ['PauseIf', 'Mem', '8bit', 0xc08a, '<',  'Delta', '8bit', 0xc08a, 1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0xffce, '=', 'Value', '',     1],
      ['AndNext', 'Mem', '8bit', 0xc089, '=', 'Value', '',     1],
      ['ResetIf', 'Mem', '8bit', 0xc089, '>', 'Delta', '8bit', 0xc089],
    ),
    alt2: $(['', 'Prior', '8bit', 0xc088, '=', 'Value', '', 4]),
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
    ['', 'Mem', '8bit', 0xc006, '=',  'Value', '',     0],
    ['', 'Mem', '8bit', 0xc007, '!=', 'Value', '',     3],
    ['', 'Mem', '8bit', 0xc089, '>',  'Delta', '8bit', 0xc089],
    ['', 'Mem', '8bit', 0xc089, '=',  'Value', '',     3],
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
      ['',        'Mem', '8bit', 0xc081, '!=', 'Value', '',     1],
      ['',        'Mem', '8bit', 0xc006, '=',  'Value', '',     0],
      ['Trigger', 'Mem', '8bit', 0xc089, '>',  'Delta', '8bit', 0xc089],
      ['PauseIf', 'Mem', '8bit', 0xc089, '!=', 'Value', '',     2,      2],
      ['',        'Mem', '8bit', 0xc089, '=',  'Value', '',     2,      1],
      ['PauseIf', 'Mem', '8bit', 0xc08a, '<',  'Delta', '8bit', 0xc08a, 1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0xffce, '=', 'Value', '',     1],
      ['AndNext', 'Mem', '8bit', 0xc089, '=', 'Value', '',     2],
      ['ResetIf', 'Mem', '8bit', 0xc089, '>', 'Delta', '8bit', 0xc089],
    ),
    alt2: $(['', 'Prior', '8bit', 0xc088, '=', 'Value', '', 4]),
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
    ['', 'Mem', '8bit', 0xc006, '=', 'Value', '',     0],
    ['', 'Mem', '8bit', 0xc089, '>', 'Delta', '8bit', 0xc089],
    ['', 'Mem', '8bit', 0xc089, '=', 'Value', '',     4],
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
      ['',        'Mem', '8bit', 0xc081, '!=', 'Value', '',     1],
      ['',        'Mem', '8bit', 0xc006, '=',  'Value', '',     0],
      ['Trigger', 'Mem', '8bit', 0xc089, '>',  'Delta', '8bit', 0xc089],
      ['PauseIf', 'Mem', '8bit', 0xc089, '!=', 'Value', '',     3,      2],
      ['',        'Mem', '8bit', 0xc089, '=',  'Value', '',     3,      1],
      ['PauseIf', 'Mem', '8bit', 0xc08a, '<',  'Delta', '8bit', 0xc08a, 1],
    ),
    alt1: $(
      ['ResetIf', 'Mem', '8bit', 0xffce, '=', 'Value', '',     1],
      ['AndNext', 'Mem', '8bit', 0xc089, '=', 'Value', '',     3],
      ['ResetIf', 'Mem', '8bit', 0xc089, '>', 'Delta', '8bit', 0xc089],
    ),
    alt2: $(['', 'Prior', '8bit', 0xc088, '=', 'Value', '', 4]),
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
    ['',       'Mem',   '8bit', 0xc036, '!=', 'Value', '',     16],
    ['OrNext', 'Prior', '8bit', 0xffce, '=',  'Value', '',     4],
    ['',       'Prior', '8bit', 0xffce, '=',  'Value', '',     5],
    ['',       'Mem',   '8bit', 0xffce, '=',  'Value', '',     13],
    ['',       'Mem',   '8bit', 0xc006, '=',  'Value', '',     0],
    ['',       'Mem',   '8bit', 0xc007, '=',  'Value', '',     0],
    ['',       'Mem',   '8bit', 0xc089, '=',  'Value', '',     4],
    ['',       'Mem',   '8bit', 0xc086, '>',  'Value', '',     10],
    ['',       'Mem',   '8bit', 0xffce, '>',  'Delta', '8bit', 0xffce],
    ['',       'Mem',   '8bit', 0xc081, '!=', 'Value', '',     1],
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
      ['', 'Mem', '8bit', 0xc086, '>=', 'Value', '',     4],
      ['', 'Mem', '8bit', 0xc087, '>=', 'Value', '',     37],
      ['', 'Mem', '8bit', 0xc087, '>',  'Delta', '8bit', 0xc087],
    ),
    alt1: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4]),
    alt2: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5]),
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
      ['', 'Mem', '8bit', 0xc086, '>=', 'Value', '',     32],
      ['', 'Mem', '8bit', 0xc086, '>',  'Delta', '8bit', 0xc086],
    ),
    alt1: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4]),
    alt2: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5]),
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
      ['', 'Mem', '8bit', 0xc086, '>=', 'Value', '',     80],
      ['', 'Mem', '8bit', 0xc086, '>',  'Delta', '8bit', 0xc086],
    ),
    alt1: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4]),
    alt2: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5]),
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
      ['', 'Mem', '8bit', 0xc085, '>=', 'Value', '',     1],
      ['', 'Mem', '8bit', 0xc085, '>',  'Delta', '8bit', 0xc085],
    ),
    alt1: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4]),
    alt2: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5]),
  },
});

set.addAchievement({
  id: 626161,
  badge: '711953',
  title: 'Skyfall Specialist',
  description: 'On Day One, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', 0xc089, '!=', 'Value', '',     0],
    ['', 'Prior', '8bit', 0xffce, '=',  'Value', '',     8],
    ['', 'Mem',   '8bit', 0xffce, '=',  'Value', '',     5],
    ['', 'Mem',   '8bit', 0xffce, '<',  'Delta', '8bit', 0xffce],
    ['', 'Mem',   '8bit', 0xc081, '!=', 'Value', '',     1],
  ),
});

set.addAchievement({
  id: 626162,
  badge: '711954',
  title: 'Distinguished Driver',
  description: 'On Day Two, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', 0xc089, '!=', 'Value', '',     0],
    ['', 'Prior', '8bit', 0xffce, '=',  'Value', '',     9],
    ['', 'Mem',   '8bit', 0xffce, '=',  'Value', '',     5],
    ['', 'Mem',   '8bit', 0xffce, '<',  'Delta', '8bit', 0xffce],
    ['', 'Mem',   '8bit', 0xc081, '!=', 'Value', '',     1],
  ),
});

set.addAchievement({
  id: 626163,
  badge: '711955',
  title: 'Snowman Slayer',
  description: 'On Day Three, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', 0xc089, '!=', 'Value', '',     0],
    ['', 'Prior', '8bit', 0xffce, '=',  'Value', '',     10],
    ['', 'Mem',   '8bit', 0xffce, '=',  'Value', '',     5],
    ['', 'Mem',   '8bit', 0xffce, '<',  'Delta', '8bit', 0xffce],
    ['', 'Mem',   '8bit', 0xc081, '!=', 'Value', '',     1],
  ),
});

set.addAchievement({
  id: 626164,
  badge: '711956',
  title: 'Blue-Ribbon Bomb Blower',
  description: 'On Day Four, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', 0xc089, '!=', 'Value', '',     0],
    ['', 'Prior', '8bit', 0xffce, '=',  'Value', '',     11],
    ['', 'Mem',   '8bit', 0xffce, '=',  'Value', '',     5],
    ['', 'Mem',   '8bit', 0xffce, '<',  'Delta', '8bit', 0xffce],
    ['', 'Mem',   '8bit', 0xc081, '!=', 'Value', '',     1],
  ),
});

set.addAchievement({
  id: 626165,
  badge: '711957',
  title: 'Rad Rocketeer',
  description: 'On Day Five, earn a Double Pay bonus on Ok difficulty or higher',
  points: 3,
  conditions: $(
    ['', 'Mem',   '8bit', 0xc089, '!=', 'Value', '',     0],
    ['', 'Prior', '8bit', 0xffce, '=',  'Value', '',     12],
    ['', 'Mem',   '8bit', 0xffce, '=',  'Value', '',     5],
    ['', 'Mem',   '8bit', 0xffce, '<',  'Delta', '8bit', 0xffce],
    ['', 'Mem',   '8bit', 0xc081, '!=', 'Value', '',     1],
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
      ['PauseIf', 'Mem', '8bit', 0xffce, '=', 'Value', '',     1],
      ['',        'Mem', '8bit', 0xc08a, '>', 'Delta', '8bit', 0xc08a, 1],
      ['ResetIf', 'Mem', '8bit', 0xc08a, '<', 'Delta', '8bit', 0xc08a],
    ),
    alt1: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4]),
    alt2: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5]),
  },
});

set.addAchievement({
  id: 626149,
  badge: '711959',
  title: 'Incredible Crash Kitties',
  description: 'Have 9 lives',
  points: 10,
  conditions: $(
    ['', 'Mem', '8bit', 0xffce, '!=', 'Value', '',     1],
    ['', 'Mem', '8bit', 0xc08a, '>',  'Delta', '8bit', 0xc08a],
    ['', 'Mem', '8bit', 0xc08a, '=',  'Value', '',     9],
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
      ['', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     13],
      ['', 'Prior', '8bit', 0xc08a, '>', 'Value', '',     0],
      ['', 'Mem',   '8bit', 0xffce, '>', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: $(
      ['AddSource', 'BCD', '8bit', 0xc085, '*', 'Value', '', 10000],
      ['AddSource', 'BCD', '8bit', 0xc086, '*', 'Value', '', 100],
      ['Measured',  'BCD', '8bit', 0xc087],
    ),
  },
});

set.addLeaderboard({
  id: 168010,
  title: 'Day One [Easy]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     8],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168011,
  title: 'Day Two [Easy]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     9],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168012,
  title: 'Day Three [Easy]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     10],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168013,
  title: 'Day Four [Easy]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     11],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168014,
  title: 'Day Five [Easy]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     12],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168015,
  title: 'Day One [Ok]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     8],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168016,
  title: 'Day Two [Ok]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     9],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168017,
  title: 'Day Three [Ok]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     10],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168018,
  title: 'Day Four [Ok]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     11],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168019,
  title: 'Day Five [Ok]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     12],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168020,
  title: 'Day One [Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     8],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168021,
  title: 'Day Two [Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     9],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168022,
  title: 'Day Three [Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     10],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168023,
  title: 'Day Four [Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     11],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168024,
  title: 'Day Five [Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     12],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168025,
  title: 'Day One [Very Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     8],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     0],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168026,
  title: 'Day Two [Very Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     9],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     1],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168027,
  title: 'Day Three [Very Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     10],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     2],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168028,
  title: 'Day Four [Very Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     11],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

set.addLeaderboard({
  id: 168029,
  title: 'Day Five [Very Hard]',
  description: 'Highest Pay',
  lowerIsBetter: false,
  type: 'FIXED2',
  conditions: {
    start: $(
      ['OrNext', 'Mem',   '8bit', 0xffce, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xffce, '=', 'Value', '',     5],
      ['',       'Prior', '8bit', 0xffce, '=', 'Value', '',     12],
      ['',       'Mem',   '8bit', 0xc088, '=', 'Value', '',     4],
      ['',       'Mem',   '8bit', 0xc089, '=', 'Value', '',     3],
      ['',       'Mem',   '8bit', 0xffce, '<', 'Delta', '8bit', 0xffce],
    ),
    cancel: $(['', 'Mem', '8bit', 0xffce, '=', 'Value', '', 1]),
    submit: '1=1',
    value: {
      core: $(['Measured', 'Value', '', 1, '=', 'Value', '', 2]),
      alt1: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 4],
        ['AddSource',  'BCD', '8bit', 0xff9a],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 100],
        ['Measured',   'BCD', '8bit', 0xc084],
      ),
      alt2: $(
        ['MeasuredIf', 'Mem', '8bit', 0xffce, '=', 'Value', '', 5],
        ['AddSource',  'BCD', '8bit', 0xff9a, '*', 'Value', '', 2],
        ['AddSource',  'BCD', '8bit', 0xff99, '*', 'Value', '', 200],
        ['Measured',   'BCD', '8bit', 0xc084, '*', 'Value', '', 2],
      ),
    },
  },
});

export default set;
