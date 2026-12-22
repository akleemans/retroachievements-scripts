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

describe('No Flinching', () => {
  const cheevo = achievement('No Flinching');

  test('pops when finishing the mansion without ducking', () => {
    const s = scenario('2-mansion-no-ducking');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('mansion-finished'));
  });

  test('does not pop when finishing with 1 health', () => {
    const s = scenario('2-mansion-no-ducking-1-health');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('down-to-1-health'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('pauses after ducking', () => {
    const s = scenario('2-mansion-ducking');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('after-ducking'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('is no longer paused after a death', () => {
    const s = scenario('2-mansion-ducking-then-death');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('after-ducking'))).toBe('paused');
    expect(result.stateAt(s.marker('death') - 1)).toBe('paused');
    expect(result.stateAt(s.marker('respawn'))).toBe('active');
    expect(result.triggered).toBe(false);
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

describe('Avalanche Escape', () => {
  const cheevo = achievement('Avalanche Escape');

  test('pops when the jungle loads after the avalanche', () => {
    const s = scenario('11-avalanche-finish');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('primed');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('avalanche-finished'));
  });

  test('pauses after running too far left', () => {
    const s = scenario('11-avalanche-left');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('primed');
    expect(result.stateAt(s.marker('too-far-left') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('too-far-left'))).toBe('paused');
    expect(result.stateAt(s.marker('death') - 1)).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('is no longer paused after a death', () => {
    const s = scenario('11-avalanche-left');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('death') - 1)).toBe('paused');
    expect(result.stateAt(s.marker('respawn'))).toBe('primed');
    expect(result.triggered).toBe(false);
  });
});

describe('Snowy Mountains', () => {
  const cheevo = achievement('Snowy Mountains');

  test('pops when the jungle loads after the avalanche', () => {
    const s = scenario('11-avalanche-finish');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('avalanche-finished'));
  });
});
