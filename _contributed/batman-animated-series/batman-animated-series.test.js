import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './batman-animated-series.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('Hooked on Phonics', () => {
  const cheevo = achievement('Hooked on Phonics');

  test('pops on the first Grappling Hook use', () => {
    const s = scenario('startup-game');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('grappling-hook'));
  });
});

describe('The Caped Crusader\'s Favorite', () => {
  const cheevo = achievement('The Caped Crusader\'s Favorite');

  test('pops when picking up the first Batarangs', () => {
    const s = scenario('startup-game');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('grappling-hook'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('batarang-pickup'));
  });

  test('pops on the first Batarang pickup in a clean Episode 1 clip', () => {
    const s = scenario('episode1-first-batarang-pickup');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.firstFrame)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('batarang-pickup'));
  });
});

describe('Prepared for the Night Ahead', () => {
  const cheevo = achievement('Prepared for the Night Ahead');

  test('does not pop with five Batarangs', () => {
    const s = scenario('startup-game');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('batarang-pickup'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('pops when a pickup reaches nine Batarangs', () => {
    const s = scenario('episode1-second-batarang-pickup');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.firstFrame)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('ninth-batarang'));
  });
});

describe('I Am the Night', () => {
  const cheevo = achievement('I Am the Night');

  test('pops when clearing Episode 5 in a run started in Episode 1 (EDITED scenario)', () => {
    const s = scenario('full-run-spliced');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-title-screen'))).toBe('reset');
    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('robot-defeated'));
  });

  test('does not pop when clearing Episode 5 without an Episode 1 start', () => {
    const s = scenario('episode5-joker-return');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('robot-defeated'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  test('the Episode 1 run is reset on the title screen after a game over', () => {
    const s = scenario('startup-game');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('death'))).toBe('active');
    expect(result.stateAt(s.marker('title-screen'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });

  test('is reset when a continue is used', () => {
    const s = scenario('episode2-scarecrow-continue');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('continue-screen'))).toBe('active');
    expect(result.stateAt(s.marker('continue'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });

  test('is reset by the first continue in Episode 3 and stays reset until the game over', () => {
    const s = scenario('episode3-catwoman-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('first-continue'))).toBe('reset');
    expect(result.wasEver('primed')).toBe(false);
    expect(result.triggered).toBe(false);
  });
});

describe('Dreams in Darkness', () => {
  const cheevo = achievement('Dreams in Darkness');

  for (const name of ['episode2-scarecrow-continue', 'episode2-scarecrow-damageless']) {
    test(`pops when entering the Scarecrow's room in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.firstFrame)).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('scarecrow-room'));
    });
  }
});

describe('Nothing to Fear', () => {
  const cheevo = achievement('Nothing to Fear');

  test('pops when leaving the Scarecrow\'s room after the fight', () => {
    const s = scenario('episode2-scarecrow-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scarecrow-defeated'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('next-room'));
  });

  test('a death and continue in the Scarecrow\'s room does not pop it', () => {
    const s = scenario('episode2-scarecrow-continue');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('respawn'))).toBe('active');
    expect(result.stateAt(s.marker('scarecrow-defeated'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('next-room'));
  });
});

describe('Fear of Victory', () => {
  const cheevo = achievement('Fear of Victory');

  test('pops when defeating the Scarecrow without taking damage', () => {
    const s = scenario('episode2-scarecrow-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scarecrow-room'))).toBe('active');
    expect(result.stateAt(s.marker('scarecrow-spawn'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('scarecrow-defeated'));
  });

  test('is reset on damage and armed again when the Scarecrow respawns after a continue', () => {
    const s = scenario('episode2-scarecrow-continue');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('scarecrow-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.stateAt(s.marker('scarecrow-respawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit-after-respawn'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('Heart of Ice', () => {
  const cheevo = achievement('Heart of Ice');

  for (const name of ['episode2-mr-freeze', 'episode2-mr-freeze-damageless']) {
    test(`pops when entering Mr. Freeze's room in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.firstFrame)).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('freeze-room'));
    });
  }
});

describe('Episode 2: The Chill of a Lifetime', () => {
  const cheevo = achievement('Episode 2: The Chill of a Lifetime');

  for (const name of ['episode2-mr-freeze', 'episode2-mr-freeze-damageless']) {
    test(`pops when Episode 3 starts in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('freeze-defeated'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('episode-3-start'));
    });
  }
});

describe('Deep Freeze', () => {
  const cheevo = achievement('Deep Freeze');

  test('pops when defeating Mr. Freeze without taking damage', () => {
    const s = scenario('episode2-mr-freeze-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('freeze-room'))).toBe('active');
    expect(result.stateAt(s.marker('freeze-spawn'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('freeze-defeated'));
  });

  test('does not pop when taking damage during the Mr. Freeze fight', () => {
    const s = scenario('episode2-mr-freeze');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('freeze-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('The Cat and the Claw', () => {
  const cheevo = achievement('The Cat and the Claw');

  for (const name of ['episode3-catwoman', 'episode3-catwoman-game-over', 'episode3-catwoman-damageless']) {
    test(`pops when entering Catwoman's room in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.firstFrame)).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('catwoman-room'));
    });
  }
});

describe('Catwalk', () => {
  const cheevo = achievement('Catwalk');

  for (const name of ['episode3-catwoman', 'episode3-catwoman-damageless']) {
    test(`pops when leaving Catwoman's room after the fight in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('catwoman-defeated'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('next-room'));
    });
  }

  test('does not pop on a game over against Catwoman', () => {
    const s = scenario('episode3-catwoman-game-over');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('final-death'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Cat Scratch Fever', () => {
  const cheevo = achievement('Cat Scratch Fever');

  test('pops when defeating Catwoman without taking damage (EDITED scenario)', () => {
    const s = scenario('episode3-catwoman-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('catwoman-room'))).toBe('active');
    expect(result.stateAt(s.marker('catwoman-spawn'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('catwoman-defeated'));
  });

  test('is reset on damage and armed again when Catwoman respawns after a continue', () => {
    const s = scenario('episode3-catwoman');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('catwoman-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.stateAt(s.marker('catwoman-respawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit-after-respawn'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });

  test('does not pop when taking damage before the defeat', () => {
    const s = scenario('episode3-catwoman-no-continue');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('catwoman-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('Pretty Poison', () => {
  const cheevo = achievement('Pretty Poison');

  for (const name of ['episode3-poison-ivy', 'episode3-poison-ivy-damageless']) {
    test(`pops when entering Poison Ivy's room in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.firstFrame)).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('ivy-room'));
    });
  }
});

describe('Episode 3: The Green Menace', () => {
  const cheevo = achievement('Episode 3: The Green Menace');

  for (const name of ['episode3-poison-ivy', 'episode3-poison-ivy-damageless']) {
    test(`pops when Episode 4 starts in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('ivy-defeated'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('episode-4-start'));
    });
  }
});

describe('House & Garden', () => {
  const cheevo = achievement('House & Garden');

  test('pops when defeating Poison Ivy without taking damage (EDITED scenario)', () => {
    const s = scenario('episode3-poison-ivy-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('ivy-room'))).toBe('active');
    expect(result.stateAt(s.marker('ivy-spawn'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('ivy-defeated'));
  });

  test('does not pop when taking damage during the Poison Ivy fight', () => {
    const s = scenario('episode3-poison-ivy');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('ivy-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('Escaping the Riddler\'s Maze', () => {
  const cheevo = achievement('Escaping the Riddler\'s Maze');

  for (const name of ['episode4-riddler', 'episode4-riddler-damageless']) {
    test(`pops when leaving the Riddler's Maze in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.firstFrame)).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('maze-exit'));
    });
  }
});

describe('Riddler\'s Reform', () => {
  const cheevo = achievement('Riddler\'s Reform');

  for (const name of ['episode4-riddler', 'episode4-riddler-damageless']) {
    test(`pops when entering the Riddler's room in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('maze-exit'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('riddler-room'));
    });
  }
});

describe('What Is Reality?', () => {
  const cheevo = achievement('What Is Reality?');

  for (const name of ['episode4-riddler', 'episode4-riddler-damageless']) {
    test(`pops when leaving the Riddler's room after the fight in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('riddler-defeated'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('next-room'));
    });
  }
});

describe('If You\'re So Smart, Why Aren\'t You Rich?', () => {
  const cheevo = achievement('If You\'re So Smart, Why Aren\'t You Rich?');

  test('pops when defeating the Riddler without taking damage (EDITED scenario)', () => {
    const s = scenario('episode4-riddler-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('riddler-room'))).toBe('active');
    expect(result.stateAt(s.marker('riddler-spawn'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('riddler-defeated'));
  });

  test('does not pop when taking damage during the Riddler fight', () => {
    const s = scenario('episode4-riddler');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('riddler-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('Fifteen Seconds to Spare', () => {
  const cheevo = achievement('Fifteen Seconds to Spare');

  test('pops when escaping the Launchpad with 18 seconds left', () => {
    const s = scenario('episode4-penguin-platforms');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('hit'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('launchpad-exit'));
  });

  test('does not pop when escaping the Launchpad with 5 seconds left', () => {
    const s = scenario('episode4-penguin-platforms-slow');
    const result = runAchievement(cheevo, s);

    // still primed at exactly 15 seconds
    expect(result.stateAt(s.marker('timer-below-15') - 1)).toBe('primed');
    expect(result.stateAt(s.marker('timer-below-15'))).toBe('active');
    expect(result.stateAt(s.marker('launchpad-exit'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Time to Split', () => {
  const cheevo = achievement('Time to Split');

  test('pops when Robin reaches the Batplane', () => {
    const s = scenario('episode4-penguin-platforms');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('launchpad-exit'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('batman-pursuit'));
  });
});

describe('Birds of a Feather', () => {
  const cheevo = achievement('Birds of a Feather');

  for (const name of ['episode4-penguin-boss', 'episode4-penguin-boss-damageless']) {
    test(`pops when entering the Penguin's room in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.firstFrame)).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('penguin-room'));
    });
  }
});

describe('Episode 4: Bank Robbing in a Gas', () => {
  const cheevo = achievement('Episode 4: Bank Robbing in a Gas');

  for (const name of ['episode4-penguin-boss', 'episode4-penguin-boss-damageless']) {
    test(`pops when Episode 5 starts in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('penguin-defeated'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('episode-5-start'));
    });
  }
});

describe('I\'ve Got Batman in My Basement', () => {
  const cheevo = achievement('I\'ve Got Batman in My Basement');

  test('pops when defeating the Penguin without taking damage (EDITED scenario)', () => {
    const s = scenario('episode4-penguin-boss-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('penguin-room'))).toBe('active');
    expect(result.stateAt(s.marker('penguin-spawn'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('penguin-defeated'));
  });

  test('does not pop when taking damage during the Penguin fight', () => {
    const s = scenario('episode4-penguin-boss');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('penguin-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('The Boy Wonder', () => {
  const cheevo = achievement('The Boy Wonder');

  test('pops when Robin takes over after the cutscene', () => {
    const s = scenario('episode2-meet-robin');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('cutscene'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('robin'));
  });
});

describe('Christmas with the Joker', () => {
  const cheevo = achievement('Christmas with the Joker');

  for (const name of ['episode1-joker', 'episode1-joker-damageless', 'hard-episode1-joker']) {
    test(`pops when entering the Joker's room in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.firstFrame)).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('joker-room'));
    });
  }
});

describe('Joker\'s Favor', () => {
  const cheevo = achievement('Joker\'s Favor');

  test('pops when defeating the Joker without taking damage', () => {
    const s = scenario('episode1-joker-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('joker-room'))).toBe('active');
    expect(result.stateAt(s.marker('joker-spawn'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('joker-defeated'));
  });

  test('does not pop when taking damage during the Joker fight', () => {
    const s = scenario('episode1-joker');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('joker-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('Be a Clown', () => {
  const cheevo = achievement('Be a Clown');

  for (const name of ['episode5-joker-return', 'episode5-joker-return-damageless', 'hard-episode5-joker-return']) {
    test(`pops when entering Gotham's Park in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.firstFrame)).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('robot-room'));
    });
  }
});

describe('Episode 5: The Joker\'s Last Laugh?', () => {
  const cheevo = achievement('Episode 5: The Joker\'s Last Laugh?');

  for (const name of ['episode5-joker-return', 'episode5-joker-return-damageless', 'hard-episode5-joker-return']) {
    test(`pops when the Joker's Robot is defeated in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('robot-spawn'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('robot-defeated'));
    });
  }
});

describe('Terror in the Sky', () => {
  const cheevo = achievement('Terror in the Sky');

  test('pops when defeating the Joker\'s Robot without taking damage', () => {
    const s = scenario('episode5-joker-return-damageless');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('robot-room'))).toBe('active');
    expect(result.stateAt(s.marker('robot-spawn'))).toBe('primed');
    expect(result.triggeredFrame).toBe(s.marker('robot-defeated'));
  });

  test('does not pop when taking damage during the Joker\'s Robot fight', () => {
    const s = scenario('episode5-joker-return');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('robot-spawn'))).toBe('primed');
    expect(result.stateAt(s.marker('hit'))).toBe('reset');
    expect(result.triggered).toBe(false);
  });
});

describe('No Laughing Matter', () => {
  const cheevo = achievement('No Laughing Matter');

  test('pops when defeating the Joker on Hard', () => {
    const s = scenario('hard-episode1-joker');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('joker-spawn'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('joker-defeated'));
  });

  test('does not pop when defeating the Joker on Normal', () => {
    const s = scenario('episode1-joker');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('joker-defeated'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Making a Joke out of the Joker', () => {
  const cheevo = achievement('Making a Joke out of the Joker');

  test('pops when defeating the Joker\'s Robot on Hard', () => {
    const s = scenario('hard-episode5-joker-return');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('robot-spawn'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('robot-defeated'));
  });

  test('does not pop when defeating the Joker\'s Robot on Normal', () => {
    const s = scenario('episode5-joker-return');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('robot-defeated'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});

describe('Episode 1: The Joke\'s On You', () => {
  const cheevo = achievement('Episode 1: The Joke\'s On You');

  for (const name of ['episode1-joker', 'episode1-joker-damageless', 'hard-episode1-joker']) {
    test(`pops when Episode 2 starts in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('joker-defeated'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('episode-2-start'));
    });
  }

  // last played episode: Episode 5 in select-episode2, Episode 1 in ep1-ep2
  for (const name of ['after-finish-select-episode2', 'after-finish-ep1-ep2']) {
    test(`does not pop when Stage Select starts the game in Episode 2 in ${name}`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('game-start'))).toBe('active');
      expect(result.triggered).toBe(false);
    });
  }
});

describe('startup-game', () => {
  const expectedPops = ['Hooked on Phonics', 'The Caped Crusader\'s Favorite'];

  test('no other achievement pops', () => {
    const s = scenario('startup-game');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode1-second-batarang-pickup', () => {
  // the first-Batarang achievement fires on any pickup
  const expectedPops = ['The Caped Crusader\'s Favorite', 'Prepared for the Night Ahead'];

  test('no other achievement pops', () => {
    const s = scenario('episode1-second-batarang-pickup');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode1-first-batarang-pickup', () => {
  const expectedPops = ['The Caped Crusader\'s Favorite'];

  test('no other achievement pops', () => {
    const s = scenario('episode1-first-batarang-pickup');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode1-joker-damageless', () => {
  // the Joker fight uses the Grappling Hook to reach his platform
  const expectedPops = ['Hooked on Phonics', 'Christmas with the Joker', 'Joker\'s Favor', 'Episode 1: The Joke\'s On You'];

  test('no other achievement pops', () => {
    const s = scenario('episode1-joker-damageless');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode1-joker', () => {
  // the Joker fight uses the Grappling Hook to reach his platform
  const expectedPops = ['Hooked on Phonics', 'Christmas with the Joker', 'Episode 1: The Joke\'s On You'];

  test('no other achievement pops', () => {
    const s = scenario('episode1-joker');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode2-meet-robin', () => {
  // Robin picks up Batarangs after the meetup
  const expectedPops = ['The Boy Wonder', 'The Caped Crusader\'s Favorite'];

  test('no other achievement pops', () => {
    const s = scenario('episode2-meet-robin');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode2-scarecrow-continue', () => {
  // Robin respawning after the continue counts as meeting him again
  const expectedPops = ['Dreams in Darkness', 'Nothing to Fear', 'The Boy Wonder'];

  test('no other achievement pops', () => {
    const s = scenario('episode2-scarecrow-continue');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode2-scarecrow-damageless', () => {
  const expectedPops = ['Dreams in Darkness', 'Fear of Victory', 'Nothing to Fear'];

  test('no other achievement pops', () => {
    const s = scenario('episode2-scarecrow-damageless');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode2-mr-freeze', () => {
  const expectedPops = ['Heart of Ice', 'Episode 2: The Chill of a Lifetime'];

  test('no other achievement pops', () => {
    const s = scenario('episode2-mr-freeze');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode2-mr-freeze-damageless', () => {
  const expectedPops = ['Heart of Ice', 'Deep Freeze', 'Episode 2: The Chill of a Lifetime'];

  test('no other achievement pops', () => {
    const s = scenario('episode2-mr-freeze-damageless');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode3-catwoman', () => {
  const expectedPops = ['The Cat and the Claw', 'Catwalk'];

  test('no other achievement pops', () => {
    const s = scenario('episode3-catwoman');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode3-catwoman-game-over', () => {
  const expectedPops = ['Hooked on Phonics', 'The Cat and the Claw'];

  test('no other achievement pops', () => {
    const s = scenario('episode3-catwoman-game-over');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode3-catwoman-no-continue', () => {
  const expectedPops = ['Hooked on Phonics', 'The Cat and the Claw', 'Catwalk'];

  test('no other achievement pops', () => {
    const s = scenario('episode3-catwoman-no-continue');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode3-catwoman-damageless', () => {
  const expectedPops = ['The Cat and the Claw', 'Cat Scratch Fever', 'Catwalk'];

  test('no other achievement pops', () => {
    const s = scenario('episode3-catwoman-damageless');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode3-poison-ivy', () => {
  const expectedPops = ['Pretty Poison', 'Episode 3: The Green Menace'];

  test('no other achievement pops', () => {
    const s = scenario('episode3-poison-ivy');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode3-poison-ivy-damageless', () => {
  const expectedPops = ['Pretty Poison', 'House & Garden', 'Episode 3: The Green Menace'];

  test('no other achievement pops', () => {
    const s = scenario('episode3-poison-ivy-damageless');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode4-riddler', () => {
  // the Riddler fight uses the Grappling Hook
  const expectedPops = [
    'Hooked on Phonics',
    'Escaping the Riddler\'s Maze',
    'Riddler\'s Reform',
    'What Is Reality?',
  ];

  test('no other achievement pops', () => {
    const s = scenario('episode4-riddler');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode4-riddler-damageless', () => {
  // the Riddler fight uses the Grappling Hook
  const expectedPops = [
    'Hooked on Phonics',
    'Escaping the Riddler\'s Maze',
    'Riddler\'s Reform',
    'What Is Reality?',
    'If You\'re So Smart, Why Aren\'t You Rich?',
  ];

  test('no other achievement pops', () => {
    const s = scenario('episode4-riddler-damageless');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode4-penguin-platforms', () => {
  const expectedPops = ['Fifteen Seconds to Spare', 'Time to Split'];

  test('no other achievement pops', () => {
    const s = scenario('episode4-penguin-platforms');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode4-penguin-platforms-slow', () => {
  test('no achievement pops', () => {
    const s = scenario('episode4-penguin-platforms-slow');
    for (const cheevo of Object.values(set.achievements)) {
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode4-penguin-boss', () => {
  const expectedPops = ['Birds of a Feather', 'Episode 4: Bank Robbing in a Gas'];

  test('no other achievement pops', () => {
    const s = scenario('episode4-penguin-boss');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode4-penguin-boss-damageless', () => {
  const expectedPops = ['Birds of a Feather', 'I\'ve Got Batman in My Basement', 'Episode 4: Bank Robbing in a Gas'];

  test('no other achievement pops', () => {
    const s = scenario('episode4-penguin-boss-damageless');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode5-joker-return', () => {
  const expectedPops = ['Be a Clown', 'Episode 5: The Joker\'s Last Laugh?'];

  test('no other achievement pops', () => {
    const s = scenario('episode5-joker-return');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('episode5-joker-return-damageless', () => {
  const expectedPops = ['Be a Clown', 'Terror in the Sky', 'Episode 5: The Joker\'s Last Laugh?'];

  test('no other achievement pops', () => {
    const s = scenario('episode5-joker-return-damageless');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('full-run-spliced', () => {
  const expectedPops = ['Be a Clown', 'Episode 5: The Joker\'s Last Laugh?', 'I Am the Night'];

  test('no other achievement pops', () => {
    const s = scenario('full-run-spliced');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('hard-episode1-joker', () => {
  const expectedPops = ['Hooked on Phonics', 'Christmas with the Joker', 'No Laughing Matter', 'Episode 1: The Joke\'s On You'];

  test('no other achievement pops', () => {
    const s = scenario('hard-episode1-joker');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('after-finish-select-episode2', () => {
  test('no achievement pops', () => {
    const s = scenario('after-finish-select-episode2');
    for (const cheevo of Object.values(set.achievements)) {
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('after-finish-ep1-ep2', () => {
  test('no achievement pops', () => {
    const s = scenario('after-finish-ep1-ep2');
    for (const cheevo of Object.values(set.achievements)) {
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});

describe('hard-episode5-joker-return', () => {
  // I Am the Night needs a run started in Episode 1, this one starts with Stage Select
  const expectedPops = ['Be a Clown', 'Episode 5: The Joker\'s Last Laugh?', 'Making a Joke out of the Joker'];

  test('no other achievement pops', () => {
    const s = scenario('hard-episode5-joker-return');
    for (const cheevo of Object.values(set.achievements)) {
      if (expectedPops.includes(cheevo.title)) continue;
      expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
    }
  });
});
