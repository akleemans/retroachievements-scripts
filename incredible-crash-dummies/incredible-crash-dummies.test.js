import {describe, test, expect} from 'vitest';
import {readdirSync} from 'node:fs';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import {parseTrigger, createPeek} from 'cruncheevos-playtest';
import set from './incredible-crash-dummies.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const leaderboard = (title) => Object.values(set.leaderboards).find((l) => l.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));
const allScenarios = readdirSync(new URL('./scenarios', import.meta.url));

// Recordings that start mid-game with savings above $4.25, so a delta/mem pop must not fire on the first frame
const midGameScenarios = ['day3-easy', 'day4-easy', 'day5-easy', 'day1-ok', 'day2-ok-game-over', 'ok-week-leftover'];

const triggeredFrames = (title) => Object.fromEntries(allScenarios
  .map((name) => [name, runAchievement(achievement(title), scenario(name)).triggeredFrame])
  .filter(([, frame]) => frame !== null));

/* ========= ACHIEVEMENTS ========= */

describe('Training Complete', () => {
  const cheevo = achievement('Training Complete');

  test('pops when the Easy week is completed, a lost life is allowed', () => {
    const s = scenario('week1-easy');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day5-results'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('week-completed'));
  });

  test('pops when the Easy week is completed without losing a life', () => {
    const s = scenario('week1-easy-no-death');

    expect(runAchievement(cheevo, s).triggeredFrame).toBe(s.marker('week-completed'));
  });

  test('does not pop when Easy Day One was not played in the run', () => {
    expect(runAchievement(cheevo, scenario('day5-easy')).triggered).toBe(false);
  });

  test('pops in no other recording', () => {
    expect(triggeredFrames('Training Complete')).toEqual({
      'week1-easy': scenario('week1-easy').marker('week-completed'),
      'week1-easy-no-death': scenario('week1-easy-no-death').marker('week-completed'),
    });
  });
});

describe('Later weeks', () => {
  const titles = ['Daily Grind', 'Performance Review', 'Shareholder Meeting', 'Employee of the Month'];

  for (const title of titles) {
    test(`${title} does not pop in any recording, passwords and Sound Test included`, () => {
      expect(triggeredFrames(title)).toEqual({});
    });
  }

  // TODO record ok-week-life-lost
  // test('Daily Grind pops when the Ok week is completed', () => {
  //   const s = scenario('ok-week-life-lost');
  //
  //   expect(runAchievement(achievement('Daily Grind'), s).triggeredFrame).toBe(s.marker('week-completed'));
  // });

  // TODO record week4-very-hard
  // test('Shareholder Meeting and Employee of the Month pop when the Very Hard week is completed', () => {
  //   const s = scenario('week4-very-hard');
  //
  //   expect(runAchievement(achievement('Shareholder Meeting'), s).triggeredFrame).toBe(s.marker('week-completed'));
  //   expect(runAchievement(achievement('Employee of the Month'), s).triggeredFrame).toBe(s.marker('week-completed'));
  // });
});

describe('Incredible Trainee', () => {
  const cheevo = achievement('Incredible Trainee');

  test('is primed from Day One on and pops when the Easy week is completed without losing a life', () => {
    const s = scenario('week1-easy-no-death');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('stage-preview'))).toBe('active');
    expect(result.stateAt(s.marker('day-start'))).toBe('primed');
    expect(result.stateAt(s.marker('day5-results'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('week-completed'));
  });

  test('is paused for the rest of the week after a lost life', () => {
    const s = scenario('week1-easy');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('life-lost') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('life-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('day5-results'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('is primed again when a new game starts after a game over', () => {
    const s = scenario('day2-ok-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('game-over-song'))).toBe('active');
    expect(result.stateAt(s.marker('day-start'))).toBe('primed');
  });

  test('does not pop when Easy Day One was not played in the run', () => {
    expect(runAchievement(cheevo, scenario('day5-easy')).triggered).toBe(false);
  });
});

describe('Incredible Worker', () => {
  const cheevo = achievement('Incredible Worker');

  test('ignores the Easy week and its lost life, primed on Ok Day One', () => {
    const s = scenario('week1-easy');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day-start'))).toBe('active');
    expect(result.stateAt(s.marker('life-lost') + 1)).toBe('active');
    expect(result.stateAt(s.lastFrame)).toBe('primed');
  });

  test('is paused after a lost life on Ok until the title screen', () => {
    const s = scenario('day2-ok-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('life-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('game-over-song'))).toBe('paused');
    expect(result.stateAt(s.marker('title-screen'))).toBe('reset');
  });

  test('is primed on Ok Day One after a Day One Ok password', () => {
    const s = scenario('password-day1-ok');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day-start'))).toBe('primed');
    expect(result.stateAt(s.marker('life-lost'))).toBe('paused');
  });
});

describe('Weeks without dying on Ok or higher', () => {
  const titles = ['Incredible Worker', 'Incredible Vice President', 'Incredible CEO'];

  for (const title of titles) {
    test(`${title} does not pop in any recording`, () => {
      expect(triggeredFrames(title)).toEqual({});
    });
  }

  test('Incredible Vice President does not pop on a Day One Hard password entered after the Ok week', () => {
    const s = scenario('ok-week-leftover');
    const result = runAchievement(achievement('Incredible Vice President'), s);

    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.stateAt(s.marker('day-start'))).toBe('primed');
    expect(result.triggered).toBe(false);
  });
});

describe('The Bare Minimum', () => {
  const cheevo = achievement('The Bare Minimum');

  test('does not pop with $2.12 in savings', () => {
    expect(runAchievement(cheevo, scenario('day1-easy')).triggered).toBe(false);
  });

  test('pops when a skipped payout jumps from $4.18 to $5.60', () => {
    const s = scenario('day2-easy');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day-results'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('savings-4-25'));
  });

  test('pops when a skipped payout lands on exactly $4.25', () => {
    const s = scenario('week1-easy');

    expect(runAchievement(cheevo, s).triggeredFrame).toBe(s.marker('savings-4-25'));
  });

  test('does not pop when a recording starts with more savings', () => {
    for (const name of midGameScenarios) {
      expect(runAchievement(cheevo, scenario(name)).triggered, name).toBe(false);
    }
  });
});

describe('Lunch Break', () => {
  const cheevo = achievement('Lunch Break');

  test('pops when the payout reaches $20.00', () => {
    const s = scenario('day1-ok');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day-results'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('savings-20'));
  });

  test('pops in no other recording', () => {
    expect(triggeredFrames('Lunch Break')).toEqual({'day1-ok': scenario('day1-ok').marker('savings-20')});
  });
});

describe('Savings of $50 and $100', () => {
  for (const title of ['Top Performer', 'Going Above and Beyond']) {
    test(`${title} does not pop with $22.28 in savings`, () => {
      expect(triggeredFrames(title)).toEqual({});
    });
  }
});

describe('Double Pay', () => {
  const titles = ['Skyfall Specialist', 'Distinguished Driver', 'Snowman Slayer', 'Blue-Ribbon Bomb Blower', 'Rad Rocketeer'];

  for (const title of titles) {
    test(`${title} does not pop in any recording`, () => {
      expect(triggeredFrames(title)).toEqual({});
    });
  }

  test('Skyfall Specialist does not pop when the Sound Test plays song 0x08 and then 0x05 on Ok', () => {
    const s = scenario('sound-test');
    const result = runAchievement(achievement('Skyfall Specialist'), s);

    // The Sound Test leaves the difficulty at Easy, so this only covers the guard together with the Ok check
    expect(result.stateAt(s.marker('song-bonus-results'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  // TODO record day1-ok-double-pay
  // test('Skyfall Specialist pops on the Double Pay results screen on Ok', () => {
  //   const s = scenario('day1-ok-double-pay');
  //
  //   expect(runAchievement(achievement('Skyfall Specialist'), s).triggeredFrame).toBe(s.marker('bonus-results'));
  // });
});

describe('Longevity for Dummies', () => {
  const cheevo = achievement('Longevity for Dummies');

  test('pops on the results screen after a 1up was collected', () => {
    const s = scenario('day2-easy');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('one-up'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('day-results'));
  });

  test('is reset when a life is lost', () => {
    const s = scenario('day2-easy-fail');

    expect(runAchievement(cheevo, s).stateAt(s.marker('life-lost'))).toBe('reset');
  });

  test('does not count the lives a new game or password sets on the title screen', () => {
    const s = scenario('password-day1-ok');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('pops in no other recording', () => {
    expect(triggeredFrames('Longevity for Dummies')).toEqual({'day2-easy': scenario('day2-easy').marker('day-results')});
  });
});

describe('Incredible Crash Kitties', () => {
  test('does not pop in any recording', () => {
    expect(triggeredFrames('Incredible Crash Kitties')).toEqual({});
  });

  // TODO record nine-lives
  // test('pops when a 1up gives 9 lives', () => {
  //   const s = scenario('nine-lives');
  //
  //   expect(runAchievement(achievement('Incredible Crash Kitties'), s).triggeredFrame).toBe(s.marker('ninth-life'));
  // });
});

/* ========= LEADERBOARDS ========= */

// Make one value group parseable as a trigger while measuredValue still reports the value
const valueGroupTrigger = (group) => {
  const conditions = group.map((condition) => `${condition}`);
  const measured = conditions.pop();
  conditions.push(/[<>=!]/.test(measured)
    ? `${measured}.4294967295.`
    : `${measured.replace(/^M:/, 'A:')}_M:0>=4294967295`);
  return parseTrigger(conditions.join('_'));
};

// Run a whole leaderboard like rcheevos does: wait for start to be false once, then start -> (cancel | submit),
// with the value reset on start and only evaluated while running. Value groups are max-of.
// Returns [{event: 'started' | 'canceled' | 'submitted', frame, value}].
const runLeaderboard = (lb, s) => {
  const trigger = (part) => parseTrigger(lb.conditions[part].map((group) => group.join('_')).join('S'));
  const [start, cancel, submit] = [trigger('start'), trigger('cancel'), trigger('submit')];
  const values = lb.conditions.value.map(valueGroupTrigger);
  const events = [];
  let state = 'waiting';
  s.frames.forEach((memory, i) => {
    const peek = createPeek(memory);
    const [startOk, cancelOk, submitOk] = [start.test(peek), cancel.test(peek), submit.test(peek)];
    const frame = s.frameNumberAt(i);
    if (state === 'waiting' || state === 'submitted') {
      if (!startOk) state = 'active';
      return;
    }
    if (state === 'active') {
      if (!startOk) return;
      state = 'started';
      values.forEach((value) => value.reset());
      events.push({event: 'started', frame});
    }
    values.forEach((value) => value.test(peek));
    if (cancelOk) {
      state = 'active';
      events.push({event: 'canceled', frame});
    } else if (submitOk) {
      state = 'submitted';
      events.push({event: 'submitted', frame, value: Math.max(...values.map((value) => value.measuredValue))});
    }
  });
  return events;
};

// Day's pay plus time bonus, each equal to the savings increase of that day
const expectedSubmissions = [
  {name: 'day1-easy', marker: 'day-results', title: 'Highest Pay - Day One (Easy)', value: 212},
  {name: 'day2-easy', marker: 'day-results', title: 'Highest Pay - Day Two (Easy)', value: 462},
  {name: 'day3-easy', marker: 'day-results', title: 'Highest Pay - Day Three (Easy)', value: 574},
  {name: 'day4-easy', marker: 'day-results', title: 'Highest Pay - Day Four (Easy)', value: 585},
  {name: 'day5-easy', marker: 'day-results', title: 'Highest Pay - Day Five (Easy)', value: 152},
  {name: 'day1-ok', marker: 'day-results', title: 'Highest Pay - Day One (Ok)', value: 243},
  {name: 'week1-easy', marker: 'day1-results', title: 'Highest Pay - Day One (Easy)', value: 272},
  {name: 'week1-easy', marker: 'day2-results', title: 'Highest Pay - Day Two (Easy)', value: 406},
  {name: 'week1-easy', marker: 'day3-results', title: 'Highest Pay - Day Three (Easy)', value: 587},
  {name: 'week1-easy', marker: 'day4-results', title: 'Highest Pay - Day Four (Easy)', value: 585},
  {name: 'week1-easy', marker: 'day5-results', title: 'Highest Pay - Day Five (Easy)', value: 136},
  {name: 'day2-ok-game-over', marker: 'game-over-song', title: 'Highest Savings', value: 2228},
];
expectedSubmissions.push(...expectedSubmissions
  .filter((e) => e.name === 'week1-easy')
  .map((e) => ({...e, name: 'week1-easy-no-death'})));

describe('Leaderboards', () => {
  for (const {name, marker, title, value} of expectedSubmissions) {
    test(`${title} submits ${value} in ${name}`, () => {
      const s = scenario(name);

      expect(runLeaderboard(leaderboard(title), s)).toEqual([
        {event: 'started', frame: s.marker(marker)},
        {event: 'submitted', frame: s.marker(marker), value},
      ]);
    });
  }

  test('no other leaderboard starts in any recording, Sound Test included', () => {
    for (const name of allScenarios) {
      const s = scenario(name);
      for (const lb of Object.values(set.leaderboards)) {
        if (expectedSubmissions.some((e) => e.name === name && e.title === lb.title)) continue;
        expect(runLeaderboard(lb, s), `${lb.title} in ${name}`).toEqual([]);
      }
    }
  });

  // TODO record day1-ok-double-pay
  // test('Highest Pay - Day One (Ok) submits the doubled pay on the Double Pay results screen', () => {
  //   const s = scenario('day1-ok-double-pay');
  //
  //   expect(runLeaderboard(leaderboard('Highest Pay - Day One (Ok)'), s)).toEqual([
  //     {event: 'started', frame: s.marker('bonus-results')},
  //     {event: 'submitted', frame: s.marker('bonus-results'), value: 0},
  //   ]);
  // });

  // TODO record week4-very-hard
  // test('Highest Savings submits the savings when the game is beaten', () => {
  //   const s = scenario('week4-very-hard');
  //
  //   expect(runLeaderboard(leaderboard('Highest Savings'), s)).toEqual([
  //     {event: 'started', frame: s.marker('game-over-song')},
  //     {event: 'submitted', frame: s.marker('game-over-song'), value: 0},
  //   ]);
  // });
});
