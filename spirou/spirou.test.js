import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './spirou.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('Heart of New York', () => {
  const cheevo = achievement('Heart of New York');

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

  // TODO record 16cyanida-cheat-to-streets
  // test('stays paused after a cheat code jump from the Cyanida boss to the Streets', () => {
  //   const s = scenario('16cyanida-cheat-to-streets');
  //   const result = runAchievement(cheevo, s);
  //
  //   expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
  //   expect(result.stateAt(s.marker('streets-loaded') + 1)).toBe('paused');
  // });
});

describe('Pocket-Sized Extra Life', () => {
  const cheevo = achievement('Pocket-Sized Extra Life');

  test('pops when the life is collected', () => {
    const s = scenario('2playroom-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('life-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('life-collected'));
  });

  test('is paused after the cheat code', () => {
    const s = scenario('1streets-cheat-to-metro-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Mind the Gap', () => {
  const cheevo = achievement('Mind the Gap');

  test('pops when the Metro is finished without taking damage', () => {
    const s = scenario('3metro-no-damage');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('metro-finished') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('metro-finished'));
  });

  test('stays paused from the first damage until the end of the Metro', () => {
    const s = scenario('3metro-damage-taken');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-damage') - 1)).toBe('active');
    expect(result.stateAt(s.marker('first-damage'))).toBe('paused');
    expect(result.stateAt(s.marker('life-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('metro-finished'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('is released when the Metro is left after a game over', () => {
    const s = scenario('1streets-cheat-to-metro-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('metro-loaded'))).toBe('active');
    expect(result.stateAt(s.marker('last-life-lost-in-metro'))).toBe('paused');
    expect(result.stateAt(s.marker('game-over-new-game') + 1)).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Pipe Dream', () => {
  const cheevo = achievement('Pipe Dream');

  test('pops when the heart below the pipes is collected', () => {
    const s = scenario('4factory-heart-below-pipes');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('heart-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('heart-collected'));
  });

  test('is paused after the cheat code', () => {
    const s = scenario('4factory-cheat-level-select');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Off the Assembly Line', () => {
  const cheevo = achievement('Off the Assembly Line');

  test('pops when the first hat in the hidden room is collected', () => {
    const s = scenario('4factory-hidden-room-collect-hat');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('room-unlocked'))).toBe('active');
    expect(result.stateAt(s.marker('first-hat-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('first-hat-collected'));
  });

  test('does not pop for a heart in the Factory', () => {
    const s = scenario('4factory-heart-below-pipes');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.triggered).toBe(false);
  });

  test('is paused after the cheat code', () => {
    const s = scenario('4factory-cheat-level-select');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('End of the Shift', () => {
  const cheevo = achievement('End of the Shift');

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

describe('Overtime', () => {
  const cheevo = achievement('Overtime');

  test('pops when the Factory is finished on Hard', () => {
    const s = scenario('4factory-finished-hard');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('factory-finished') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('factory-finished'));
  });

  test('does not pop when the Factory is finished on Easy', () => {
    const s = scenario('4factory-finished');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.triggered).toBe(false);
  });
});

describe('A Life on the Rooftops', () => {
  const cheevo = achievement('A Life on the Rooftops');

  test('pops when the life is collected', () => {
    const s = scenario('5rooftops1-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('life-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('life-collected'));
  });

  test('is paused after the cheat code', () => {
    const s = scenario('4factory-cheat-level-select');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('rooftops-loaded'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('No Micropulsor Needed', () => {
  const cheevo = achievement('No Micropulsor Needed');

  test('pops when Rooftops 1 is finished without shooting', () => {
    const s = scenario('5rooftops1-finish-without-shooting');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('rooftops-finished') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('rooftops-finished'));
  });

  test('stays paused from the first shot until the end of Rooftops 1', () => {
    const s = scenario('5rooftops1-finish-with-shooting');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-shot') - 1)).toBe('active');
    expect(result.stateAt(s.marker('first-shot'))).toBe('paused');
    expect(result.stateAt(s.marker('rooftops-finished'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('is not paused by a shot in another level', () => {
    const s = scenario('4factory-hidden-room-collect-hat');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('wall-shot'))).toBe('active');
    expect(result.wasEver('paused')).toBe(false);
    expect(result.triggered).toBe(false);
  });

  test('is not paused by the cheat code', () => {
    const s = scenario('4factory-cheat-level-select');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('rooftops-loaded'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Clown Machine', () => {
  const cheevo = achievement('Clown Machine');

  test('pops when the Clown machine is defeated with 12 bullets', () => {
    const s = scenario('15base-defeat-clown-machine');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('clown-machine-defeated') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('clown-machine-defeated'));
  });

  test('is paused from the 13th bullet on, including bullets fired by holding B', () => {
    const s = scenario('15base-clown-machine-bullets');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('thirteenth-bullet') - 1)).toBe('active');
    expect(result.framesInState('paused')).toEqual([{from: s.marker('thirteenth-bullet'), to: s.lastFrame}]);
    expect(result.triggered).toBe(false);
  });

  test('does not pop when the Clown machine is defeated after 13 bullets, bullets before the fight do not count', () => {
    const s = scenario('15base-defeat-clown-machine-too-many-shots');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('fight-started'))).toBe('active');
    expect(result.stateAt(s.marker('thirteenth-bullet') - 1)).toBe('active');
    expect(result.stateAt(s.marker('thirteenth-bullet'))).toBe('paused');
    expect(result.stateAt(s.marker('clown-machine-defeated'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  // TODO record 15base-defeat-clown-machine-dying again: 13+ bullets, lose the last heart, then win the next fight with 12 or fewer
  // test('is released by a death and pops in the next fight', () => {
  //   const s = scenario('15base-defeat-clown-machine-dying');
  //   const result = runAchievement(cheevo, s);
  //
  //   expect(result.stateAt(s.marker('thirteenth-bullet'))).toBe('paused');
  //   expect(result.stateAt(s.marker('clown-machine-despawned'))).toBe('active');
  //   expect(result.triggeredFrame).toBe(s.marker('clown-machine-defeated'));
  // });
});
