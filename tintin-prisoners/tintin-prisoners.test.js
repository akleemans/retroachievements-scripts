import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './tintin-prisoners.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('Speedy Delivery', () => {
  const cheevo = achievement('Speedy Delivery');

  test('pops when fast enough', () => {
    const s = scenario('1-museum-carry-boxes-fast');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('key-collected'));
  });

  test('does not pop when too slow', () => {
    const s = scenario('1-museum-carry-boxes-slow');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Museum Detective', () => {
  const cheevo = achievement('Museum Detective');

  test('pops when the mansion loads after the end sequence', () => {
    const s = scenario('1-museum-finish');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('end-sequence-started'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('museum-finished'));
  });

  test('does not pop when jumping to the mansion with the level select cheat', () => {
    const s = scenario('1-cheat-used');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-used') - 1)).toBe('active');
    expect(result.stateAt(s.marker('cheat-used'))).toBe('paused');
    expect(result.stateAt(s.marker('mansion-selected'))).toBe('paused');
    expect(result.triggered).toBe(false);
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

describe('Bullet Dodger', () => {
  const cheevo = achievement('Bullet Dodger');

  test('pops when finishing the forest without taking damage', () => {
    const s = scenario('3-forest-finished');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('primed');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('forest-finished'));
  });

  test('pauses after taking damage', () => {
    const s = scenario('3-forest-damage-taken');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('forest-entered') + 1)).toBe('primed');
    expect(result.stateAt(s.marker('damage-taken') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('damage-taken'))).toBe('paused');
    expect(result.stateAt(s.marker('death') - 1)).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('is no longer paused after a death', () => {
    const s = scenario('3-forest-damage-taken');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('respawn'))).toBe('primed');
    expect(result.stateAt(s.marker('damage-taken-after-respawn') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('damage-taken-after-respawn'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Through the Forest', () => {
  const cheevo = achievement('Through the Forest');

  test('pops when the car chase loads after the forest', () => {
    const s = scenario('3-forest-finished');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('forest-finished'));
  });

  test('does not pop on entering the forest or after a death', () => {
    const s = scenario('3-forest-damage-taken');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('forest-entered'))).toBe('active');
    expect(result.stateAt(s.marker('respawn'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('does not pop when jumping from the forest to the car chase with the level select cheat', () => {
    const s = scenario('1-cheat-used2');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('paused');
    expect(result.stateAt(s.marker('forest-selected'))).toBe('paused');
    expect(result.stateAt(s.marker('car-chase-selected'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Broken Brakes', () => {
  const cheevo = achievement('Broken Brakes');

  test('pops when staying at 100 or more until the finish', () => {
    const s = scenario('4-car-race-fast');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('speed-100-reached') - 1)).toBe('active');
    expect(result.stateAt(s.marker('speed-100-reached'))).toBe('primed');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('race-finished'));
  });

  test('pauses after dropping below 100', () => {
    const s = scenario('4-car-race');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('speed-100-reached'))).toBe('primed');
    expect(result.stateAt(s.marker('below-100') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('below-100'))).toBe('paused');
    expect(result.stateAt(s.marker('death') - 1)).toBe('paused');
  });

  test('is no longer paused after a death', () => {
    const s = scenario('4-car-race');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('respawn'))).toBe('active');
    expect(result.stateAt(s.marker('below-100-after-respawn') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('below-100-after-respawn'))).toBe('paused');
  });

  test('does not pop when finishing after dropping below 100', () => {
    const s = scenario('4-car-race');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('race-finished'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('does not pop when finishing without ever reaching 100', () => {
    const s = scenario('4-car-race-below-100');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('race-finished'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Car Chase', () => {
  const cheevo = achievement('Car Chase');

  test('pops when the docks load after the race', () => {
    for (const name of ['4-car-race', '4-car-race-fast', '4-car-race-below-100']) {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
      expect(result.triggered).toBe(true);
      expect(result.triggeredFrame).toBe(s.marker('race-finished'));
    }
  });
});

describe('Chasing Calculus', () => {
  const cheevo = achievement('Chasing Calculus');

  test('pops when the docks load after the race on hard', () => {
    const s = scenario('4-hard-car-chase');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('race-finished'));
  });

  test('does not pop when finishing the race on easy', () => {
    const s = scenario('4-car-race');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('race-finished'))).toBe('active');
    expect(result.triggered).toBe(false);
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
