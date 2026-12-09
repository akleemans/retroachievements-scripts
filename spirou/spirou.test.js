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

  test('is reset on the title menu after the ending', () => {
    const s = scenario('16cyanida-defeat');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('cyanida-defeated'))).toBe('active');
    expect(result.stateAt(s.marker('title-menu-after-ending') - 1)).toBe('active');
    expect(result.stateAt(s.marker('title-menu-after-ending'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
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
    expect(result.stateAt(s.marker('metro-finished') - 1)).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('metro-finished'));
  });

  test('is paused by damage until a life is lost, then by damage after the restart until the Metro is left', () => {
    const s = scenario('3metro-damage-taken');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-damage') - 1)).toBe('primed');
    expect(result.framesInState('paused')).toEqual([
      {from: s.marker('first-damage'), to: s.marker('life-lost') - 1},
      {from: s.marker('damage-after-life-lost'), to: s.marker('factory-loaded') - 1},
    ]);
    expect(result.stateAt(s.marker('life-lost'))).toBe('reset');
    expect(result.stateAt(s.marker('life-lost') + 1)).toBe('primed');
    expect(result.triggered).toBe(false);
  });

  test('a lost life releases the damage lock for a retry', () => {
    const s = scenario('3metro-damage-then-died');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-damage') - 1)).toBe('primed');
    expect(result.framesInState('paused')).toEqual([
      {from: s.marker('first-damage'), to: s.marker('life-lost') - 1},
      {from: s.marker('damage-after-life-lost'), to: s.lastFrame},
    ]);
    expect(result.stateAt(s.marker('life-lost'))).toBe('reset');
    expect(result.stateAt(s.marker('damage-after-life-lost') - 1)).toBe('primed');
    expect(result.triggered).toBe(false);
  });

  test('is primed in the Metro after a stage select, a lost life without damage does not pause', () => {
    const s = scenario('1streets-cheat-to-metro-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('metro-loaded'))).toBe('active');
    expect(result.stateAt(s.marker('last-life-lost-in-metro'))).toBe('primed');
    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('game-over-new-game'))).toBe('active');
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
    expect(result.stateAt(s.marker('rooftops-finished') - 1)).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('rooftops-finished'));
  });

  test('stays paused from the first shot until the end of Rooftops 1', () => {
    const s = scenario('5rooftops1-finish-with-shooting');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-shot') - 1)).toBe('primed');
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

describe('Eight Hats High', () => {
  const cheevo = achievement('Eight Hats High');

  test('pops when the 8th hat is collected, the heart is not counted', () => {
    const s = scenario('6rooftops2-all-hats');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('scenario-start'))).toBe(0);
    expect(result.measuredAt(s.marker('first-hat-collected'))).toBe(1);
    expect(result.measuredAt(s.marker('heart-collected') - 1)).toBe(6);
    expect(result.measuredAt(s.marker('heart-collected'))).toBe(6);
    expect(result.measuredAt(s.marker('seventh-hat-collected'))).toBe(7);
    expect(result.measuredAt(s.marker('last-hat-collected') - 1)).toBe(7);
    expect(result.wasEver('paused')).toBe(false);
    expect(result.triggeredFrame).toBe(s.marker('last-hat-collected'));
  });

  test('does not count Swamps hats with the same object IDs', () => {
    const s = scenario('11swamps-collect-hats');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.lastFrame)).toBe(0);
    expect(result.triggered).toBe(false);
  });
});

describe('Scrap Metal', () => {
  const cheevo = achievement('Scrap Metal');

  test('pops when the Mecha boss is defeated without damage', () => {
    const s = scenario('7mechaboss-no-damage');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('mecha-boss-defeated') - 1)).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('mecha-boss-defeated'));
  });

  test('is paused by damage until a life is lost or the Mecha boss is left', () => {
    const s = scenario('7mechaboss-with-damage');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('mecha-boss-loaded') + 1)).toBe('primed');
    expect(result.framesInState('paused')).toEqual([
      {from: s.marker('first-damage'), to: s.marker('life-lost') - 1},
      {from: s.marker('damage-after-life-lost'), to: s.marker('aeroplane-loaded') - 1},
    ]);
    expect(result.triggered).toBe(false);
  });
});

describe('Refuelled in Mid-Air', () => {
  const cheevo = achievement('Refuelled in Mid-Air');

  test('pops when fuel is collected after the fuel ran out', () => {
    const s = scenario('8airplane-0-fuel');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('fuel-empty'))).toBe('active');
    expect(result.stateAt(s.marker('refuelled') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('refuelled'));
  });

  test('does not pop when a fuel can is collected before the fuel ran out, or the tank is refilled after crashing', () => {
    const s = scenario('8airplane-0-fuel-crash');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('fuel-can-collected'))).toBe('active');
    expect(result.stateAt(s.marker('fuel-empty'))).toBe('active');
    expect(result.stateAt(s.marker('life-lost'))).toBe('reset');
    expect(result.stateAt(s.marker('tank-refilled'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('does not pop when the fuel goes down', () => {
    const s = scenario('8airplane-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.triggered).toBe(false);
  });
});

describe('In Pursuit of Cyanida', () => {
  const cheevo = achievement('In Pursuit of Cyanida');

  test('pops when the life is collected', () => {
    const s = scenario('8airplane-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('life-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('life-collected'));
  });
  test('is paused after the cheat code', () => {
    const s = scenario('4factory-cheat-level-select');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Peak Performance', () => {
  const cheevo = achievement('Peak Performance');

  test('pops when the life is collected', () => {
    const s = scenario('9mountain-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('life-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('life-collected'));
  });
  test('is paused after the cheat code', () => {
    const s = scenario('4factory-cheat-level-select');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Buried Treasure', () => {
  const cheevo = achievement('Buried Treasure');

  test('pops when the life is collected', () => {
    const s = scenario('10catacombs-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('life-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('life-collected'));
  });

  test('is paused after the cheat code', () => {
    const s = scenario('17-cyanida-beat-stage-select-no-damage');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened') - 1)).toBe('active');
    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Escaping the Catacombs', () => {
  const cheevo = achievement('Escaping the Catacombs');

  test('pops when the Catacombs are finished', () => {
    const s = scenario('10catacombs-finished');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('catacombs-finished') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('catacombs-finished'));
  });

  test('pops when the Catacombs are finished on Hard', () => {
    const s = scenario('10catacombs-finished-hard');
    const result = runAchievement(cheevo, s);

    expect(result.triggeredFrame).toBe(s.marker('catacombs-finished'));
  });

  test('is paused after the cheat code', () => {
    const s = scenario('17-cyanida-beat-stage-select-no-damage');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Dead Serious', () => {
  const cheevo = achievement('Dead Serious');

  test('pops when the Catacombs are finished on Hard', () => {
    const s = scenario('10catacombs-finished-hard');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('catacombs-finished') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('catacombs-finished'));
  });

  test('does not pop when the Catacombs are finished on Easy', () => {
    const s = scenario('10catacombs-finished');
    const result = runAchievement(cheevo, s);

    expect(result.triggered).toBe(false);
  });
});

describe('Swamp Hatter', () => {
  const cheevo = achievement('Swamp Hatter');

  test('pops when the 18th hat is collected', () => {
    const s = scenario('11swamps-collect-hats');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.measuredAt(s.marker('scenario-start'))).toBe(0);
    expect(result.measuredAt(s.marker('seventeenth-hat-collected'))).toBe(17);
    expect(result.stateAt(s.marker('eighteenth-hat-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('eighteenth-hat-collected'));
  });

  test('does not count Rooftops 2 hats with the same object IDs', () => {
    const s = scenario('6rooftops2-all-hats');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('last-hat-collected'))).toBe(0);
    expect(result.triggered).toBe(false);
  });
});

describe('Jungle Fever', () => {
  const cheevo = achievement('Jungle Fever');

  test('pops when the life is collected', () => {
    const s = scenario('12jungle-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('life-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('life-collected'));
  });
  test('is paused after the cheat code', () => {
    const s = scenario('4factory-cheat-level-select');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Spirou and Spip on the Raft', () => {
  const cheevo = achievement('Spirou and Spip on the Raft');

  test('pops when the River raft is finished with 4 hearts', () => {
    const s = scenario('13riverraft-4-hearts');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('river-finished') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('river-finished'));
  });

  test('does not pop when the River raft is finished with 3 hearts', () => {
    const s = scenario('13riverraft-3-hearts');
    const result = runAchievement(cheevo, s);

    expect(result.triggered).toBe(false);
  });
});

describe('Ten Seconds Under', () => {
  const cheevo = achievement('Ten Seconds Under');

  test('is locked when the River raft is loaded', () => {
    const s = scenario('score-70k');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('river-loaded') + 1)).toBe('active');
    expect(result.measuredAt(s.lastFrame)).toBe(0);
    expect(result.wasEver('primed')).toBe(false);
  });

  test('is locked by a lost life, unlocked by the 600th frame of a swim in a row', () => {
    const s = scenario('13riverraft-swimming-10sec3');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('life-lost'))).toBe('active');
    expect(result.measuredAt(s.marker('swimming-started') + 598)).toBe(599);
    expect(result.stateAt(s.marker('swimming-started') + 598)).toBe('active');
    expect(result.measuredAt(s.marker('swimming-started') + 599)).toBe(600);
    expect(result.stateAt(s.marker('swimming-started') + 600)).toBe('primed');
    expect(result.measuredAt(s.marker('swimming-ended'))).toBe(0);
    expect(result.stateAt(s.marker('third-swim-started'))).toBe('primed');
    expect(result.stateAt(s.marker('third-life-lost'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('shows the progress of the current swim only', () => {
    const s = scenario('13riverraft-swimming-10sec2');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('swimming-started'))).toBe(1);
    expect(result.measuredAt(s.marker('swimming-ended') - 1)).toBe(556);
    expect(result.measuredAt(s.marker('swimming-ended'))).toBe(0);
    expect(result.measuredAt(s.marker('swimming-started-again'))).toBe(1);
    expect(result.measuredAt(s.marker('swimming-ended-again') - 1)).toBe(256);
    expect(result.triggered).toBe(false);
  });

  // The recording starts in the middle of the River raft, so the lock isn't set before the swim
  test('pops when the River raft is finished after a 10 second swim', () => {
    const s = scenario('13riverraft-swimming-10sec6');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('swimming-started') + 599)).toBe(600);
    expect(result.stateAt(s.marker('river-finished') - 1)).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('river-finished'));
  });

  test('does not count swimming in the Cave', () => {
    const s = scenario('14cave-hidden-room');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('scenario-start'))).toBe(0);
    expect(result.triggered).toBe(false);
  });
});

describe('Spelunker', () => {
  const cheevo = achievement('Spelunker');

  test('pops when the first hat in the hidden area is collected', () => {
    const s = scenario('14cave-hidden-room');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('first-hat-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('first-hat-collected'));
  });

  test('does not pop for Swamps hats with the same object IDs', () => {
    const s = scenario('11swamps-collect-hats');
    const result = runAchievement(cheevo, s);

    expect(result.triggered).toBe(false);
  });
});

describe('Behind Enemy Lines', () => {
  const cheevo = achievement('Behind Enemy Lines');

  test('pops when the life in Base 1 is collected, but not the heart', () => {
    const s = scenario('15base1-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('life-on-screen'))).toBe('active');
    expect(result.stateAt(s.marker('heart-collected'))).toBe('active');
    expect(result.stateAt(s.marker('life-collected') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('life-collected'));
  });

  test('does not pop for the Easy-only life in Base 2 or the restart of Base 1', () => {
    const s = scenario('16base2-before-life');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('life-collected'))).toBe('active');
    expect(result.stateAt(s.marker('life-lost'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Clown Machine', () => {
  const cheevo = achievement('Clown Machine');

  test('pops when the Clown machine is defeated with 12 bullets', () => {
    const s = scenario('15base-defeat-clown-machine');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('clown-machine-defeated') - 1)).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('clown-machine-defeated'));
  });

  test('is paused from the 13th bullet on, including bullets fired by holding B', () => {
    const s = scenario('15base-clown-machine-bullets');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('thirteenth-bullet') - 1)).toBe('primed');
    expect(result.framesInState('paused')).toEqual([{from: s.marker('thirteenth-bullet'), to: s.lastFrame}]);
    expect(result.triggered).toBe(false);
  });

  test('does not pop when the Clown machine is defeated after 13 bullets, bullets before the fight do not count', () => {
    const s = scenario('15base-defeat-clown-machine-too-many-shots');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('fight-started'))).toBe('primed');
    expect(result.stateAt(s.marker('thirteenth-bullet') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('thirteenth-bullet'))).toBe('paused');
    expect(result.stateAt(s.marker('clown-machine-defeated'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Not a Second to Lose', () => {
  const cheevo = achievement('Not a Second to Lose');

  test('pops when Base 2 is finished with 44 left on the timer', () => {
    const s = scenario('16base2-in-time');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('base-finished') - 1)).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('base-finished'));
  });

  test('pops when Base 2 is finished with exactly 40 left on the timer', () => {
    const s = scenario('17-cyanida-beat-hard');
    const result = runAchievement(cheevo, s);

    expect(result.triggeredFrame).toBe(s.marker('base-finished'));
  });

  test('does not pop when Base 2 is finished with 38 left on the timer', () => {
    const s = scenario('16base2-too-late');
    const result = runAchievement(cheevo, s);

    expect(result.triggered).toBe(false);
  });
});

describe('Back to Champignac', () => {
  const cheevo = achievement('Back to Champignac');

  test('pops when Cyanida is defeated', () => {
    const s = scenario('17cyanida-beat');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('cyanida-defeated') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('cyanida-defeated'));
  });

  test('pops when Cyanida is defeated after losing a life', () => {
    const s = scenario('16cyanida-defeat');
    const result = runAchievement(cheevo, s);

    expect(result.triggeredFrame).toBe(s.marker('cyanida-defeated'));
  });

  test('does not pop after a stage select to Cyanida', () => {
    const s = scenario('17-cyanida-beat-stage-select-no-damage');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.stateAt(s.marker('cyanida-defeated'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  // A game over also writes Next level 0x00, but Level goes to the Streets in the same frame
  test('does not pop on a game over at Cyanida', () => {
    const s = scenario('17cyanida-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('game-over'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('Short Circuit', () => {
  const cheevo = achievement('Short Circuit');

  test('pops when Cyanida is defeated on Hard', () => {
    const s = scenario('17-cyanida-beat-hard');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('cyanida-defeated') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('cyanida-defeated'));
  });

  test('does not pop when Cyanida is defeated on Easy', () => {
    const s = scenario('17cyanida-beat');
    const result = runAchievement(cheevo, s);

    expect(result.triggered).toBe(false);
  });
});

describe('No Recharge for Cyanida', () => {
  const cheevo = achievement('No Recharge for Cyanida');

  test('pops when Cyanida is defeated without damage', () => {
    const s = scenario('17cyanida-beat');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('cyanida-defeated') - 1)).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('cyanida-defeated'));
  });

  test('pops after a stage select when the fight after the last lost life is won without damage', () => {
    const s = scenario('17-cyanida-beat-stage-select-no-damage');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cyanida-loaded') + 1)).toBe('primed');
    expect(result.framesInState('paused')).toEqual([
      {from: s.marker('first-damage'), to: s.marker('life-lost') - 1},
      {from: s.marker('damage-after-life-lost'), to: s.marker('last-life-lost') - 1},
    ]);
    expect(result.stateAt(s.marker('cyanida-defeated') - 1)).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('cyanida-defeated'));
  });

  test('does not pop when damage is taken after the last lost life', () => {
    const s = scenario('17-cyanida-beat-hard');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-damage'))).toBe('paused');
    expect(result.stateAt(s.marker('life-lost'))).toBe('reset');
    expect(result.stateAt(s.marker('life-lost') + 1)).toBe('primed');
    expect(result.stateAt(s.marker('damage-after-life-lost'))).toBe('paused');
    expect(result.stateAt(s.marker('cyanida-defeated'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('does not pop on a game over at Cyanida', () => {
    const s = scenario('17cyanida-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-damage'))).toBe('paused');
    expect(result.stateAt(s.marker('last-life-lost'))).toBe('reset');
    expect(result.stateAt(s.marker('game-over'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('Twenty-Five Hats Make a Head', () => {
  const cheevo = achievement('Twenty-Five Hats Make a Head');

  test('pops when 25 hats are traded for a life on the level end screen', () => {
    const s = scenario('25-hats-life');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('playroom-finished'))).toBe('active');
    expect(result.stateAt(s.marker('hats-traded-for-life') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('hats-traded-for-life'));
  });

  test('does not pop when a life is collected', () => {
    const s = scenario('8airplane-collect-life');
    const result = runAchievement(cheevo, s);

    expect(result.triggered).toBe(false);
  });

  test('does not pop when the lives are set to 3 after a game over', () => {
    const s = scenario('1streets-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('game-over-new-game'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('High Score Hotel', () => {
  const cheevo = achievement('High Score Hotel');

  test('pops when the level end bonus raises the score to 70,000', () => {
    const s = scenario('score-70k');
    const result = runAchievement(cheevo, s);

    expect(result.wasEver('paused')).toBe(false);
    expect(result.stateAt(s.marker('jungle-finished'))).toBe('active');
    expect(result.stateAt(s.marker('score-70k-reached') - 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('score-70k-reached'));
  });

  test('pops when the score reaches 70,000 while playing', () => {
    const s = scenario('score-70k-during-level');
    const result = runAchievement(cheevo, s);

    expect(result.triggeredFrame).toBe(s.marker('score-70k-reached'));
  });

  test('is paused after the cheat code', () => {
    const s = scenario('17-cyanida-beat-stage-select-no-damage');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cheat-menu-opened'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });
});

describe('Game over and password start', () => {
  // The known password puts Level on the Swamps on the title menu, with or without entering it
  test('no achievement pops on a game over at Cyanida or on a password start', () => {
    const s = scenario('17cyanida-game-over');

    for (const cheevo of Object.values(set.achievements)) {
      const result = runAchievement(cheevo, s);
      expect(result.triggered, cheevo.title).toBe(false);
      expect(result.stateAt(s.marker('swamps-started-without-password')), cheevo.title).not.toBe('paused');
      expect(result.stateAt(s.marker('swamps-started-with-password')), cheevo.title).not.toBe('paused');
    }
  });
});

/* ========= LEADERBOARDS ========= */

const leaderboard = (title) => Object.values(set.leaderboards).find((l) => l.title === title);

// Use LB start/cancel/submit as conditions like achievement
const lbTrigger = (lb, part) => ({conditions: lb.conditions[part]});

// Make value expression parseable as a trigger while measuredAt() still reports the value
const lbValue = (lb) => {
  const groups = lb.conditions.value;
  if (groups.length > 1) throw new Error(`leaderboard "${lb.title}": max-of ($) values are not supported`);
  const conditions = groups[0].map((condition) => `${condition}`);
  const measured = conditions.pop();
  if (/[<>=!]/.test(measured)) {
    conditions.push(`${measured}.4294967295.`);
  } else {
    // Modified value can't take a comparison, move it to an AddSource
    conditions.push(measured.replace(/^M:/, 'A:'), 'M:0>=4294967295');
  }
  return conditions.join('_');
};

describe('Leaderboard: High Score', () => {
  const lb = leaderboard('High Score');

  const gamesBeaten = [
    {name: '16cyanida-defeat', score: 90925},
    {name: '17cyanida-beat', score: 89925},
    {name: '17-cyanida-beat-hard', score: 91525},
  ];

  for (const {name, score} of gamesBeaten) {
    test(`submits ${score} when Cyanida is defeated (${name})`, () => {
      const s = scenario(name);
      const start = runAchievement(lbTrigger(lb, 'start'), s);
      const value = runAchievement(lbValue(lb), s);

      expect(start.triggeredFrame).toBe(s.marker('cyanida-defeated'));
      expect(value.measuredAt(s.marker('cyanida-defeated'))).toBe(score);
    });
  }

  test('submits on game over, the score is cleared on that frame', () => {
    const s = scenario('score-points-then-game-over');
    const start = runAchievement(lbTrigger(lb, 'start'), s);
    const value = runAchievement(lbValue(lb), s);

    // Lives lost with lives left don't submit
    expect(start.triggeredFrame).toBe(s.marker('game-over-new-game'));
    expect(value.measuredAt(s.marker('last-life-lost'))).toBe(3075);
    expect(value.measuredAt(s.marker('game-over-new-game'))).toBe(3075);
    expect(value.measuredAt(s.marker('game-over-new-game') + 1)).toBe(0);
  });

  test('submits on game over without points', () => {
    const s = scenario('1streets-game-over');
    const start = runAchievement(lbTrigger(lb, 'start'), s);
    const value = runAchievement(lbValue(lb), s);

    // No points were scored in this recording
    expect(start.wasEver('paused')).toBe(false);
    expect(start.triggeredFrame).toBe(s.marker('game-over-new-game'));
    expect(value.measuredAt(s.marker('game-over-new-game'))).toBe(0);
  });

  test('submits on game over at Cyanida', () => {
    const s = scenario('17cyanida-game-over');
    const start = runAchievement(lbTrigger(lb, 'start'), s);
    const value = runAchievement(lbValue(lb), s);

    expect(start.wasEver('paused')).toBe(false);
    expect(start.triggeredFrame).toBe(s.marker('game-over'));
    expect(value.measuredAt(s.marker('game-over'))).toBe(88875);
  });

  test('does not submit a game over after stage select, the lock is released on the title menu', () => {
    const s = scenario('1streets-cheat-to-metro-game-over');
    const start = runAchievement(lbTrigger(lb, 'start'), s);

    const titleMenu = s.marker('title-menu-after-game-over');
    expect(start.framesInState('paused')).toEqual([{from: s.marker('cheat-menu-opened'), to: titleMenu - 1}]);
    expect(start.triggered).toBe(false);
  });

  test('does not submit when Cyanida is defeated after stage select', () => {
    const s = scenario('17-cyanida-beat-stage-select-no-damage');
    const start = runAchievement(lbTrigger(lb, 'start'), s);

    expect(start.framesInState('paused')).toEqual([{from: s.marker('cheat-menu-opened'), to: s.lastFrame}]);
    expect(start.triggered).toBe(false);
  });
});
