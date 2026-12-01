import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './motocross-maniacs.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

// When falling backwards, the rider only starts moving a few frames into the crash
const CRASH_DELAY = 10;

const resetsAfter = (result, frame) => {
  for (let f = frame; f <= frame + CRASH_DELAY; f++) {
    if (result.stateAt(f) === 'reset') return true;
  }
  return false;
};

describe('Qualify on Course 3 without crashing', () => {
  const cheevo = achievement('Wary Driver');

  test('resets when crashing on a low platform', () => {
    const s = scenario('course3a-crash');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('race-start'))).toBe('primed');
    expect(result.stateAt(s.marker('crash') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('crash'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });

  // Ticket 118376: crashes high on the screen were not detected
  test('resets when crashing on raised ground', () => {
    const s = scenario('course3a-ramp-crash');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('crash-high') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('crash-high'))).toBe('reset');
    expect(result.stateAt(s.marker('crash-low') - 1)).toBe('active');
    expect(result.stateAt(s.marker('crash-low'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });

  test('pops when qualifying without a crash', () => {
    const s = scenario('course3a-win2');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('race-start'))).toBe('primed');
    expect(result.stateAt(s.marker('goal'))).toBe('primed');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('race-won'));
  });

  test('is not primed on Course 7', () => {
    for (const name of ['course7-crash', 'course7-win']) {
      const result = runAchievement(cheevo, scenario(name));

      expect(result.wasEver('primed'), name).toBe(false);
      expect(result.triggered, name).toBe(false);
    }
  });
});

describe('Qualify on Course 7 without crashing', () => {
  const cheevo = achievement('Championship Driver');

  test('resets on every crash, at any height', () => {
    const s = scenario('course7-crash');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('race-start'))).toBe('primed');
    expect(result.stateAt(s.marker('crash1') - 1)).toBe('primed');
    for (let i = 1; i <= 10; i++) {
      expect(resetsAfter(result, s.marker(`crash${i}`)), `crash${i}`).toBe(true);
    }
    expect(result.triggered).toBe(false);
  });

  test('does not pop when qualifying with crashes', () => {
    const s = scenario('course7-win');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('race-start'))).toBe('primed');
    expect(result.stateAt(s.marker('first-crash') - 1)).toBe('primed');
    expect(resetsAfter(result, s.marker('first-crash'))).toBe(true);
    expect(resetsAfter(result, s.marker('last-crash'))).toBe(true);
    expect(result.stateAt(s.marker('race-won'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('is not primed on Course 3', () => {
    for (const name of ['course3a-crash', 'course3a-ramp-crash', 'course3a-win2']) {
      const result = runAchievement(cheevo, scenario(name));

      expect(result.wasEver('primed'), name).toBe(false);
      expect(result.triggered, name).toBe(false);
    }
  });

  // TODO record course7-win-no-crash
  // test('pops when qualifying without a crash', () => {
  //   const s = scenario('course7-win-no-crash');
  //   const result = runAchievement(cheevo, s);
  //
  //   expect(result.stateAt(s.marker('race-start'))).toBe('primed');
  //   expect(result.triggeredFrame).toBe(s.marker('race-won'));
  // });
});
