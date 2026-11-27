import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './spirou.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('Heart in the Streets', () => {
  const cheevo = achievement('TODO heart in the streets');

  test('pops when the heart is collected', () => {
    const s = scenario('1streets-collect-heart');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('heart-collected') - 1)).toBe('active');
    expect(result.wasEver('paused')).toBe(false);
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('heart-collected'));
  });

  test('is paused from the cheat code on until the next game over', () => {
    const s = scenario('1streets-cheat-to-metro-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened') - 1)).toBe('active');
    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.stateAt(s.marker('metro-loaded'))).toBe('paused');
    expect(result.stateAt(s.marker('last-life-lost-in-metro') + 1)).toBe('paused');
    expect(result.stateAt(s.marker('game-over-new-game') - 1)).toBe('paused');
    expect(result.stateAt(s.marker('game-over-new-game') + 1)).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('is not paused by a game over in the Streets', () => {
    const s = scenario('1streets-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('last-life-lost'))).toBe('active');
    expect(result.stateAt(s.marker('game-over-new-game'))).toBe('reset');
    expect(result.stateAt(s.marker('game-over-new-game') + 1)).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('is reset when a new game starts after the ending', () => {
    const s = scenario('16cyanida-defeat');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('cyanida-defeated'))).toBe('active');
    expect(result.stateAt(s.marker('new-game-after-ending') - 1)).toBe('active');
    expect(result.stateAt(s.marker('new-game-after-ending'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('Finish the Factory', () => {
  const cheevo = achievement('TODO Finish the Factory');

  test('does not pop or pause while playing the Streets', () => {
    const s = scenario('1streets-collect-heart');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.triggered).toBe(false);
  });

  test('does not pop when leaving the Factory with the cheat code level select', () => {
    const s = scenario('4factory-cheat-level-select');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened') - 1)).toBe('active');
    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.stateAt(s.marker('rooftops-selected'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('pops when the Factory is finished', () => {
    const s = scenario('4factory-finished');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('factory-finished') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('factory-finished'));
  });
});
