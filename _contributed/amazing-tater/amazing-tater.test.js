import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './amazing-tater.js';

const achievements = Object.values(set.achievements);
const achievement = (title) => achievements.find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('All recordings', () => {
  const level1 = achievements.filter((a) => a.description.endsWith(' on Level 1')).map((a) => a.title);
  const expectedPops = {
    'beginner-four-floors': [],
    'beginner-full-game': ['Beginner Mode? What\'s That?'],
    'puzzle-first-floors': level1,
    'puzzle-multi-character': ['I Feel Suffocated'],
    'puzzle-quit-and-practice': [],
    'practice-fifteen-floors': ['What Am I Practicing For?'],
    'practice-under-five-minutes': ['I\'m Fast AF Boiii', 'What Am I Practicing For?'],
    'practice-restart': [],
    'action-forest-five': ['Find Five Exits in the Forest'],
    'action-picnic-restart': [],
    'practice-a-menu': [],
    'puzzle-last-floor': ['There...', 'Puzzle Master!!!'],
  };

  for (const [name, expected] of Object.entries(expectedPops)) {
    test(`${name} pops only the expected achievements`, () => {
      const s = scenario(name);
      const popped = achievements.filter((a) => runAchievement(a, s).triggered).map((a) => a.title);
      expect(popped.sort()).toEqual([...expected].sort());
    });
  }
});

describe('Puzzle floors', () => {
  const floorAchievement = (level, floor) => {
    const found = achievements.find((a) => a.description === `Clear Floor ${floor} on Level ${level}`);
    if (!found) throw new Error(`no achievement for Level ${level} Floor ${floor}`);
    return found;
  };

  test('pop at the clear of each floor on Level 1, not at a retry', () => {
    const s = scenario('puzzle-first-floors');
    for (let floor = 1; floor <= 10; floor++) {
      const cheevo = floorAchievement(1, floor);
      const result = runAchievement(cheevo, s);
      for (const retry of ['floor-6-retry', 'floor-7-retry', 'floor-9-retry']) {
        if (s.marker(retry) < s.marker(`floor-${floor}-clear`)) {
          expect(result.stateAt(s.marker(retry)), `${cheevo.title} at ${retry}`).toBe('active');
        }
      }
      expect(result.triggeredFrame, cheevo.title).toBe(s.marker(`floor-${floor}-clear`));
    }
  });

  test('pop at the clear of Floors 9 and 10 on Level 4, not at an exit before the last one', () => {
    const s = scenario('puzzle-last-floor');
    const floor10 = runAchievement(floorAchievement(4, 10), s);

    expect(runAchievement(floorAchievement(4, 9), s).triggeredFrame).toBe(s.marker('floor-9-clear'));
    for (const exit of ['first-exit', 'second-exit', 'third-exit']) {
      expect(floor10.stateAt(s.marker(exit)), exit).toBe('active');
    }
    expect(floor10.triggeredFrame).toBe(s.marker('floor-10-clear'));
  });

  test('do not pop for floors of other levels', () => {
    const s = scenario('puzzle-first-floors');
    for (let level = 2; level <= 4; level++) {
      for (let floor = 1; floor <= 10; floor++) {
        const cheevo = floorAchievement(level, floor);
        expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
      }
    }
  });
});

describe('I Feel Suffocated', () => {
  const cheevo = achievement('I Feel Suffocated');

  test('pops when the last character leaves the floor, not the first', () => {
    const s = scenario('puzzle-multi-character');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-exit'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('floor-clear'));
  });
});

describe('The Journey Begins Again!', () => {
  const cheevo = achievement('The Journey Begins Again!');

  test('does not pop at the floor setup after a quit or after a Practice game', () => {
    const s = scenario('puzzle-quit-and-practice');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('setup-after-quit'))).toBe('active');
    expect(result.stateAt(s.marker('setup-after-practice'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Beginner Mode? What\'s That?', () => {
  const cheevo = achievement('Beginner Mode? What\'s That?');

  test('counts the cleared floors, no pop after 4 floors', () => {
    const s = scenario('beginner-four-floors');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('first-floor'))).toBe(0);
    expect(result.measuredAt(s.marker('help'))).toBe(4);
    expect(result.triggered).toBe(false);
  });

  test('pops at the 10th cleared floor', () => {
    const s = scenario('beginner-full-game');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('floor-9-clear'))).toBe(9);
    expect(result.stateAt(s.marker('floor-9-clear'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('floor-10-clear'));
  });
});

describe('Find Five Exits in the Forest', () => {
  const cheevo = achievement('Find Five Exits in the Forest');

  test('pops at the 5th cleared floor', () => {
    const s = scenario('action-forest-five');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('floor-4-clear'))).toBe(4);
    expect(result.stateAt(s.marker('floor-4-clear'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('floor-5-clear'));
  });
});

describe('Eat Five Levels at the Picnic', () => {
  const cheevo = achievement('Eat Five Levels at the Picnic');

  test('a new game starts counting from 0 again', () => {
    const s = scenario('action-picnic-restart');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('floor-1-clear'))).toBe(1);
    expect(result.measuredAt(s.marker('new-game'))).toBe(0);
    expect(result.triggered).toBe(false);
  });

  test('does not count Puzzle Forest floors', () => {
    const s = scenario('action-forest-five');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('floor-5-clear'))).toBe(0);
    expect(result.triggered).toBe(false);
  });

  // TODO record action-picnic-five
  // test('pops at the 5th cleared floor', () => {
  //   const s = scenario('action-picnic-five');
  //   const result = runAchievement(cheevo, s);
  //
  //   expect(result.triggeredFrame).toBe(s.marker('floor-5-clear'));
  // });
});

describe('What Am I Practicing For?', () => {
  const cheevo = achievement('What Am I Practicing For?');

  test('counts a cleared Practice floor, no pop after 1 floor', () => {
    const s = scenario('puzzle-quit-and-practice');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('practice-floor'))).toBe(0);
    expect(result.measuredAt(s.marker('practice-end'))).toBe(1);
    expect(result.triggered).toBe(false);
  });

  test('pops at the 15th cleared floor', () => {
    const s = scenario('practice-fifteen-floors');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('floor-14-clear'))).toBe(14);
    expect(result.stateAt(s.marker('floor-14-clear'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('floor-15-clear'));
  });

  test('a new game resets the count, its start is not a cleared floor', () => {
    const s = scenario('practice-restart');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('floor-5-clear'))).toBe(5);
    expect(result.measuredAt(s.marker('new-game'))).toBe(5);
    expect(result.measuredAt(s.marker('timer-restart'))).toBe(0);
    expect(result.measuredAt(s.marker('new-game-floor-10-clear'))).toBe(10);
    expect(result.triggered).toBe(false);
  });
});

describe('Practice A menu', () => {
  test('RETRY and RETN neither restart the timer nor change the floors left', () => {
    const s = scenario('practice-a-menu');
    const timer = (f) => (s.valueAt(f, 0xc2d5) * 0x10000) + (s.valueAt(f, 0xc2d6) * 0x100) + s.valueAt(f, 0xc2d7);
    for (let f = s.marker('timer-start') + 1; f < s.marker('quit'); f++) {
      expect(timer(f), `timer at ${f}`).toBeGreaterThan(timer(f - 1));
      expect(s.valueAt(f, 0xc2d8), `floors left at ${f}`).toBe(0x10);
    }
  });
});

describe('I\'m Fast AF Boiii', () => {
  const cheevo = achievement('I\'m Fast AF Boiii');

  test('does not pop when the 15th floor is cleared after 5 minutes', () => {
    const s = scenario('practice-fifteen-floors');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('five-minutes'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('pops at the 15th cleared floor under 5 minutes', () => {
    const s = scenario('practice-under-five-minutes');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('floor-14-clear'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('floor-15-clear'));
  });
});
