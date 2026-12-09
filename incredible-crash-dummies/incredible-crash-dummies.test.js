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
const midGameScenarios = ['day3-easy', 'day4-easy', 'day5-easy', 'day1-ok', 'day2-ok-game-over', 'ok-week-leftover', 'day4-ok', 'day4-ok-double-pay'];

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
      'playthrough-testing': scenario('playthrough-testing').marker('easy-week-completed'),
    });
  });
});

describe('Daily Grind', () => {
  const cheevo = achievement('Daily Grind');

  test('pops when the OK week is completed after the Easy week, lost lives allowed', () => {
    const s = scenario('playthrough-testing');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('ok-day5-results'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('ok-week-completed'));
  });

  test('pops in no other recording, passwords and Sound Test included', () => {
    expect(triggeredFrames('Daily Grind')).toEqual({'playthrough-testing': scenario('playthrough-testing').marker('ok-week-completed')});
  });
});

describe('Later weeks', () => {
  const titles = ['Performance Review', 'Shareholder Meeting'];

  for (const title of titles) {
    test(`${title} does not pop in any recording, passwords and Sound Test included`, () => {
      expect(triggeredFrames(title)).toEqual({});
    });
  }

  test('Shareholder Meeting does not pop when Very Hard Day One was skipped', () => {
    const s = scenario('very-hard-ending');
    const result = runAchievement(achievement('Shareholder Meeting'), s);

    expect(result.stateAt(s.marker('week-completed'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Employee of the Month', () => {
  const cheevo = achievement('Employee of the Month');

  test('pops when the Very Hard week is completed after Easy Day One without a title screen', () => {
    const s = scenario('very-hard-ending');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day5-results'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('week-completed'));
  });

  test('pops in no other recording', () => {
    expect(triggeredFrames('Employee of the Month')).toEqual({'very-hard-ending': scenario('very-hard-ending').marker('week-completed')});
  });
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

  test('pops in an unedited Easy week without losing a life, a 1up included', () => {
    const s = scenario('playthrough-testing');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('easy-day1-start'))).toBe('primed');
    expect(result.stateAt(s.marker('easy-one-up'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('easy-week-completed'));
  });

  test('is paused for the rest of the week after a lost life', () => {
    const s = scenario('week1-easy');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('life-lost') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('life-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('day5-results'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('is never primed in a two-player game, where the deaths of player 2 are not visible', () => {
    const s = scenario('two-player');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('primed')).toBe(false);
    expect(result.stateAt(s.marker('p2-life-lost'))).toBe('active');
    expect(result.stateAt(s.marker('p1-life-lost'))).toBe('paused');
  });

  test('is primed on Day One of a game started after the Sound Test', () => {
    const s = scenario('sound-test-then-game');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('song-day-one'))).toBe('active');
    expect(result.stateAt(s.marker('day-start'))).toBe('primed');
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

  test('ignores the Easy week and its lost life, primed on OK Day One', () => {
    const s = scenario('week1-easy');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day-start'))).toBe('active');
    expect(result.stateAt(s.marker('life-lost') + 1)).toBe('active');
    expect(result.stateAt(s.lastFrame)).toBe('primed');
  });

  test('is paused after a lost life on OK until the title screen', () => {
    const s = scenario('day2-ok-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('life-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('game-over-song'))).toBe('paused');
    expect(result.stateAt(s.marker('title-screen'))).toBe('reset');
  });

  test('is primed on OK Day One after a Day One OK password', () => {
    const s = scenario('password-day1-ok');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day-start'))).toBe('primed');
    expect(result.stateAt(s.marker('life-lost'))).toBe('paused');
  });

  test('is primed on OK Day One after the Easy week and paused by a lost life on OK Day Five', () => {
    const s = scenario('playthrough-testing');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('easy-week-completed'))).toBe('active');
    expect(result.stateAt(s.marker('ok-day1-start'))).toBe('primed');
    expect(result.stateAt(s.marker('ok-life-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('ok-week-completed'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Weeks without dying on OK or higher', () => {
  const titles = ['Incredible Worker', 'Incredible Vice President', 'Incredible CEO'];

  for (const title of titles) {
    test(`${title} does not pop in any recording`, () => {
      expect(triggeredFrames(title)).toEqual({});
    });
  }

  test('Incredible Vice President does not pop on a Day One Hard password entered after the OK week', () => {
    const s = scenario('ok-week-leftover');
    const result = runAchievement(achievement('Incredible Vice President'), s);

    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.stateAt(s.marker('day-start'))).toBe('primed');
    expect(result.triggered).toBe(false);
  });

  test('Incredible Vice President is primed on Hard Day One, paused by a lost life and reset on the title screen', () => {
    const s = scenario('playthrough-testing');
    const result = runAchievement(achievement('Incredible Vice President'), s);

    expect(result.stateAt(s.marker('ok-week-completed'))).toBe('active');
    expect(result.stateAt(s.marker('hard-day1-start'))).toBe('primed');
    expect(result.stateAt(s.marker('hard-life-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('game-over-song'))).toBe('paused');
    expect(result.stateAt(s.marker('title-screen'))).toBe('reset');
  });

  test('Incredible CEO is paused by a lost life on Very Hard Day Five', () => {
    const s = scenario('very-hard-ending');
    const result = runAchievement(achievement('Incredible CEO'), s);

    expect(result.stateAt(s.marker('state-jump-lives-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('day5-results'))).toBe('paused');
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
    expect(triggeredFrames('Lunch Break')).toEqual({
      'day1-ok': scenario('day1-ok').marker('savings-20'),
      'day1-ok-double-pay': scenario('day1-ok-double-pay').marker('savings-20'),
      'playthrough-testing': scenario('playthrough-testing').marker('savings-20'),
    });
  });
});

describe('Top Performer', () => {
  const cheevo = achievement('Top Performer');

  test('pops when the Double Pay payout passes $50.00', () => {
    const s = scenario('day4-ok-double-pay');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('payout'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('savings-50'));
  });

  test('does not pop when the same day ends at $44.34 without Double Pay', () => {
    expect(runAchievement(cheevo, scenario('day4-ok')).triggered).toBe(false);
  });

  test('pops when a normal OK Day Five payout passes $50.00', () => {
    const s = scenario('playthrough-testing');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('ok-day5-results'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('savings-50'));
  });

  test('pops in no other recording', () => {
    expect(triggeredFrames('Top Performer')).toEqual({
      'day4-ok-double-pay': scenario('day4-ok-double-pay').marker('savings-50'),
      'playthrough-testing': scenario('playthrough-testing').marker('savings-50'),
    });
  });
});

describe('Going Above and Beyond', () => {
  test('does not pop with $51.99 in savings', () => {
    expect(triggeredFrames('Going Above and Beyond')).toEqual({});
  });
});

describe('Double Pay', () => {
  const titles = ['Skyfall Specialist', 'Distinguished Driver', 'Snowman Slayer', 'Blue-Ribbon Bomb Blower', 'Rad Rocketeer'];

  test('Blue-Ribbon Bomb Blower pops when the Day Four song goes to the Double Pay results on OK', () => {
    const s = scenario('day4-ok-double-pay');
    const result = runAchievement(achievement('Blue-Ribbon Bomb Blower'), s);

    expect(result.stateAt(s.marker('day-start'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('bonus-results'));
  });

  test('Blue-Ribbon Bomb Blower does not pop on the normal Day Four results', () => {
    expect(runAchievement(achievement('Blue-Ribbon Bomb Blower'), scenario('day4-ok')).triggered).toBe(false);
  });

  test('Skyfall Specialist pops when the Day One song goes to the Double Pay results on OK', () => {
    const s = scenario('day1-ok-double-pay');
    const result = runAchievement(achievement('Skyfall Specialist'), s);

    expect(result.stateAt(s.marker('day-start'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('bonus-results'));
  });

  test('Skyfall Specialist does not pop on the normal Day One results', () => {
    expect(runAchievement(achievement('Skyfall Specialist'), scenario('day1-ok')).triggered).toBe(false);
  });

  const doublePayScenario = {'Skyfall Specialist': 'day1-ok-double-pay', 'Blue-Ribbon Bomb Blower': 'day4-ok-double-pay'};
  for (const title of titles) {
    test(`${title} pops in no other recording`, () => {
      const name = doublePayScenario[title];
      expect(triggeredFrames(title)).toEqual(name ? {[name]: scenario(name).marker('bonus-results')} : {});
    });
  }

  test('Skyfall Specialist does not pop when the Sound Test plays song 0x08 and then 0x05 on OK', () => {
    const s = scenario('sound-test');
    const result = runAchievement(achievement('Skyfall Specialist'), s);

    // The Sound Test leaves the difficulty at Easy, so this only covers the guard together with the OK check
    expect(result.stateAt(s.marker('song-bonus-results'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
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

  test('does not pop when the day is failed after a 1up', () => {
    const s = scenario('nine-lives');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('life-lost'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });

  test('does not count the lives a new game or password sets on the title screen', () => {
    const s = scenario('password-day1-ok');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('pops in no other recording', () => {
    expect(triggeredFrames('Longevity for Dummies')).toEqual({
      'day2-easy': scenario('day2-easy').marker('day-results'),
      'playthrough-testing': scenario('playthrough-testing').marker('easy-day2-results'),
    });
  });
});

describe('Incredible Crash Kitties', () => {
  const cheevo = achievement('Incredible Crash Kitties');

  test('pops when a 1up gives 9 lives', () => {
    const s = scenario('nine-lives');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('day-start'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('ninth-life'));
  });

  test('pops in no other recording', () => {
    expect(triggeredFrames('Incredible Crash Kitties')).toEqual({'nine-lives': scenario('nine-lives').marker('ninth-life')});
  });
});

describe('Two players', () => {
  test('no achievement pops, the savings, day and lives only hold player 1', () => {
    const s = scenario('two-player');

    // Player 1 passes $4.25 at savings-4-25, The Bare Minimum would pop there in a 1-player game
    expect(s.valueAt(s.marker('savings-4-25'), 0xc086)).toBe(0x05);
    for (const cheevo of Object.values(set.achievements)) {
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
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
  {name: 'day1-easy', marker: 'day-results', title: 'Day One - Easy', value: 212},
  {name: 'day2-easy', marker: 'day-results', title: 'Day Two - Easy', value: 462},
  {name: 'day3-easy', marker: 'day-results', title: 'Day Three - Easy', value: 574},
  {name: 'day4-easy', marker: 'day-results', title: 'Day Four - Easy', value: 585},
  {name: 'day5-easy', marker: 'day-results', title: 'Day Five - Easy', value: 152},
  {name: 'day1-ok', marker: 'day-results', title: 'Day One - OK', value: 243},
  {name: 'day4-ok', marker: 'day-results', title: 'Day Four - OK', value: 825},
  // Double Pay: $7.95 x 2
  {name: 'day4-ok-double-pay', marker: 'bonus-results', title: 'Day Four - OK', value: 1590},
  // Double Pay with time left: ($2.32 + 42 s) x 2, the time bonus is doubled too
  {name: 'day1-ok-double-pay', marker: 'bonus-results', title: 'Day One - OK', value: 548},
  {name: 'week1-easy', marker: 'day1-results', title: 'Day One - Easy', value: 272},
  {name: 'week1-easy', marker: 'day2-results', title: 'Day Two - Easy', value: 406},
  {name: 'week1-easy', marker: 'day3-results', title: 'Day Three - Easy', value: 587},
  {name: 'week1-easy', marker: 'day4-results', title: 'Day Four - Easy', value: 585},
  {name: 'week1-easy', marker: 'day5-results', title: 'Day Five - Easy', value: 136},
  {name: 'day2-ok-game-over', marker: 'game-over-song', title: 'Highest Savings', value: 2228},
  {name: 'very-hard-ending', marker: 'ending', title: 'Highest Savings', value: 314},
  {name: 'very-hard-ending', marker: 'day5-results', title: 'Day Five - Very Hard', value: 314},
  // The Sound Test flag is cleared on the title screen before the game starts
  {name: 'sound-test-then-game', marker: 'day-results', title: 'Day One - Easy', value: 314},
  {name: 'playthrough-testing', marker: 'easy-day1-results', title: 'Day One - Easy', value: 319},
  {name: 'playthrough-testing', marker: 'easy-day2-results', title: 'Day Two - Easy', value: 579},
  {name: 'playthrough-testing', marker: 'easy-day3-results', title: 'Day Three - Easy', value: 813},
  {name: 'playthrough-testing', marker: 'easy-day4-results', title: 'Day Four - Easy', value: 485},
  {name: 'playthrough-testing', marker: 'easy-day5-results', title: 'Day Five - Easy', value: 134},
  {name: 'playthrough-testing', marker: 'ok-day1-results', title: 'Day One - OK', value: 298},
  {name: 'playthrough-testing', marker: 'ok-day2-results', title: 'Day Two - OK', value: 777},
  {name: 'playthrough-testing', marker: 'ok-day3-results', title: 'Day Three - OK', value: 862},
  {name: 'playthrough-testing', marker: 'ok-day4-results', title: 'Day Four - OK', value: 705},
  {name: 'playthrough-testing', marker: 'ok-day5-results', title: 'Day Five - OK', value: 181},
  {name: 'playthrough-testing', marker: 'hard-day1-results', title: 'Day One - Hard', value: 251},
  {name: 'playthrough-testing', marker: 'hard-day2-results', title: 'Day Two - Hard', value: 794},
  {name: 'playthrough-testing', marker: 'game-over-song', title: 'Highest Savings', value: 6198},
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

  test('no leaderboard starts in a two-player game', () => {
    const s = scenario('two-player');

    for (const lb of Object.values(set.leaderboards)) {
      expect(runLeaderboard(lb, s), lb.title).toEqual([]);
    }
  });

  test('no other leaderboard starts in any recording, Sound Test included', () => {
    for (const name of allScenarios) {
      const s = scenario(name);
      for (const lb of Object.values(set.leaderboards)) {
        if (expectedSubmissions.some((e) => e.name === name && e.title === lb.title)) continue;
        expect(runLeaderboard(lb, s), `${lb.title} in ${name}`).toEqual([]);
      }
    }
  });
});
