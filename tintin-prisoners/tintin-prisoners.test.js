import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './tintin-prisoners.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('Speedy Delivery', () => {
  const cheevo = achievement('Speedy Delivery');

  test('pops when fast enough', () => {
    const s = scenario('1museum-carry-boxes-fast');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('key-collected'));
  });

  test('does not pop when too slow', () => {
    const s = scenario('1museum-carry-boxes-slow');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Museum Detective', () => {
  const cheevo = achievement('Museum Detective');

  test('pops when the mansion loads after the end sequence', () => {
    const s = scenario('1a-finish-museum');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('end-sequence-started'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('museum-finished'));
  });
});

describe('Haunted Mansion', () => {
  const cheevo = achievement('Haunted Mansion');

  test('pops when the forest loads after the mansion', () => {
    const s = scenario('2-mansion-finish');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('mansion-finished'));
  });
});
