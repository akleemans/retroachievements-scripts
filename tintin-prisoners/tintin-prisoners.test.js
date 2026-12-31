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

describe('Healthy Breeze', () => {
  const cheevo = achievement('Healthy Breeze');

  test('pops when finishing the docks with full health', () => {
    const s = scenario('5-docks-full-health');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('primed');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('docks-finished'));
  });

  // 5-docks has no max health (0xdeef) recorded, so it reads as 0 here
  test('does not pop when finishing the docks with 1 health', () => {
    const s = scenario('5-docks');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('docks-finished'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Dockyard', () => {
  const cheevo = achievement('Dockyard');

  test('pops when finishing the docks, with any health', () => {
    for (const name of ['5-docks', '5-docks-full-health']) {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('scenario-start')), name).toBe('active');
      expect(result.triggered, name).toBe(true);
      expect(result.triggeredFrame, name).toBe(s.marker('docks-finished'));
    }
  });
});

describe('Between Boxes', () => {
  const cheevo = achievement('Between Boxes');

  test('pops when collecting the 1-up', () => {
    const s = scenario('6-life-pickup');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('life-collected'));
  });

  test('does not pop when finishing the level', () => {
    const s = scenario('6-run-the-docks-finish');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('does not pop on a game over', () => {
    const s = scenario('6-run-the-docks-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('game-over'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Run the Docks', () => {
  const cheevo = achievement('Run the Docks');

  test('pops when the next level loads after Run the Docks', () => {
    const s = scenario('6-run-the-docks-finish');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('run-the-docks-finished'));
  });

  test('does not pop on a death', () => {
    const s = scenario('6-life-pickup');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('death'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Aboard the Pachacamac', () => {
  const cheevo = achievement('Aboard the Pachacamac');

  test('pops when the market loads after the deck', () => {
    const s = scenario('7-deck-finish');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('last-room-entered'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('deck-finished'));
  });
});

describe('Unexpected Help', () => {
  const cheevo = achievement('Unexpected Help');

  test('pops when the cliff loads after the market', () => {
    const s = scenario('8-market-finish');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('market-finished'));
  });
});

describe('Clever Logistics', () => {
  const cheevo = achievement('Clever Logistics');

  test('pops when finishing the cliff after carrying 1 stone', () => {
    const s = scenario('9-cliff-1stone-carried');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('primed');
    expect(result.stateAt(s.marker('first-stone-picked-up'))).toBe('primed');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('cliff-finished'));
  });

  test('pauses when picking up a second stone', () => {
    const s = scenario('9-cliff-2stones-carried');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('primed');
    expect(result.stateAt(s.marker('first-stone-picked-up'))).toBe('primed');
    expect(result.stateAt(s.marker('second-stone-picked-up') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('second-stone-picked-up'))).toBe('paused');
    expect(result.stateAt(s.lastFrame)).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  // Health never reaches 0xff on the fall, only the lives go down
  test('does not count stones carried before a death', () => {
    const s = scenario('9-cliff-1stone-death-1stone');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('primed');
    expect(result.stateAt(s.marker('first-stone-picked-up'))).toBe('primed');
    expect(result.stateAt(s.marker('fall-death') + 1)).toBe('primed');
    expect(result.stateAt(s.marker('second-stone-picked-up'))).toBe('primed');
    expect(result.stateAt(s.marker('health-death') + 1)).toBe('primed');
    expect(result.triggered).toBe(false);
  });
});

describe('Cliff Climber', () => {
  const cheevo = achievement('Cliff Climber');

  test('pops when the condor loads after the cliff', () => {
    for (const name of ['9-cliff-finish', '9-cliff-1stone-carried']) {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('scenario-start')), name).toBe('active');
      expect(result.triggered, name).toBe(true);
      expect(result.triggeredFrame, name).toBe(s.marker('cliff-finished'));
    }
  });
});

describe('Shortest Flight Path', () => {
  const cheevo = achievement('Shortest Flight Path');

  test('pops when finishing the condor with 1 clock', () => {
    const s = scenario('10-condor-one-clock');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('timer-started'))).toBe('primed');
    expect(result.stateAt(s.marker('first-clock-collected'))).toBe('primed');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('condor-finished'));
  });

  test('pauses when collecting the second clock', () => {
    const s = scenario('10-condor-two-clocks');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.stateAt(s.marker('first-clock-collected'))).toBe('primed');
    expect(result.stateAt(s.marker('second-clock-collected') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('second-clock-collected'))).toBe('paused');
    expect(result.stateAt(s.marker('condor-finished'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('does not count clocks collected before a death', () => {
    const s = scenario('10-condor-clock-death-clock');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-clock-collected'))).toBe('primed');
    expect(result.stateAt(s.marker('timer-restarted'))).toBe('primed');
    expect(result.stateAt(s.marker('clock-collected-again'))).toBe('primed');
    expect(result.stateAt(s.lastFrame)).toBe('primed');
    expect(result.triggered).toBe(false);
  });
});

describe('El Cóndor Pasa', () => {
  const cheevo = achievement('El Cóndor Pasa');

  test('pops when the avalanche loads after the condor, on any difficulty', () => {
    for (const name of ['10-condor', '10-condor-hard', '10-condor-one-clock', '10-condor-two-clocks']) {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('scenario-start')), name).toBe('active');
      expect(result.triggered, name).toBe(true);
      expect(result.triggeredFrame, name).toBe(s.marker('condor-finished'));
    }
  });
});

describe('No Peak Too Steep', () => {
  const cheevo = achievement('No Peak Too Steep');

  test('pops when the avalanche loads after the condor on hard', () => {
    const s = scenario('10-condor-hard');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('condor-finished'));
  });

  test('does not pop when finishing the condor on easy', () => {
    const s = scenario('10-condor');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('condor-finished'))).toBe('active');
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

describe('Off With You!', () => {
  const cheevo = achievement('Off With You!');

  test('pops on the nineteenth crocodile hit', () => {
    const s = scenario('12-jungle-crocodiles2');
    const result = runAchievement(cheevo, s);

    expect(result.measuredTarget).toBe(19);
    expect(result.stateAt(s.marker('scenario-start'))).toBe('active');
    expect(result.measuredAt(s.marker('first-crocodile-hit') - 1)).toBe(0);
    expect(result.measuredAt(s.marker('first-crocodile-hit'))).toBe(1);
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('nineteenth-crocodile-hit'));
  });

  test('counts a crocodile that is hit late in its attack', () => {
    const s = scenario('12-jungle-crocodiles2');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('attacking-crocodile-hit') - 1)).toBe(8);
    expect(result.measuredAt(s.marker('attacking-crocodile-hit'))).toBe(9);
  });

  test('does not pop with 18 hits after a death, earlier hits do not count', () => {
    const s = scenario('12-jungle-crocodiles');
    const result = runAchievement(cheevo, s);

    expect(result.measuredAt(s.marker('third-crocodile-hit'))).toBe(3);
    expect(result.measuredAt(s.marker('life-lost') - 1)).toBe(3);
    expect(result.measuredAt(s.marker('life-lost'))).toBe(0);
    expect(result.measuredAt(s.marker('eighteenth-crocodile-hit-after-death'))).toBe(18);
    expect(result.measuredAt(s.marker('jungle-finished') - 1)).toBe(18);
    expect(result.triggered).toBe(false);
  });
});

describe('Paddling Through the Water', () => {
  const cheevo = achievement('Paddling Through the Water');

  test('pops when the waterfall loads after the jungle', () => {
    for (const name of ['12-jungle-crocodiles', '12-jungle-crocodiles2']) {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('scenario-start')), name).toBe('active');
      expect(result.triggered, name).toBe(true);
      expect(result.triggeredFrame, name).toBe(s.marker('jungle-finished'));
    }
  });
});
