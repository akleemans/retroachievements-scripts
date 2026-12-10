import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './trax.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('Skilled - Multiplayer', () => {
  const cheevo = achievement('Skilled - Multiplayer');

  test('pops when winning a match without pressing A', () => {
    const s = scenario('multi-play');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('match-3-play'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('match-3-won'));
  });

  test('pressing A in the match locks the match', () => {
    const s = scenario('multi-play');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('match-2-play'))).toBe('active');
    expect(result.stateAt(s.marker('match-2-a-press'))).toBe('paused');
    expect(result.stateAt(s.marker('match-2-lost') - 1)).toBe('paused');
  });

  test('pressing A on the map screen does not lock the match', () => {
    const s = scenario('multi-play');
    const result = runAchievement(cheevo, s);

    // 0xff98 keeps showing A until play starts, the game doesn't read the joypad in between
    expect(result.stateAt(s.marker('match-1-play'))).toBe('active');
    expect(result.stateAt(s.marker('match-1-lost') - 1)).toBe('active');
  });

  test('does not pop when winning a match after pressing A', () => {
    const s = scenario('multi-win-with-a');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('match-play'))).toBe('active');
    expect(result.stateAt(s.marker('a-press'))).toBe('paused');
    expect(result.stateAt(s.marker('match-won'))).toBe('paused');
    expect(result.triggered).toBe(false);
  });

  test('pops on a win without A right after a win with A', () => {
    const s = scenario('multi-win-twice');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('match-1-a-press'))).toBe('paused');
    expect(result.stateAt(s.marker('match-2-play'))).toBe('active');
    expect(result.stateAt(s.marker('match-2-a-press'))).toBe('paused');
    expect(result.stateAt(s.marker('match-2-won'))).toBe('paused');
    expect(result.stateAt(s.marker('match-3-play'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('match-3-won'));
  });
});

const expectedPops = {
  'multi-play': ['Skilled - Multiplayer'],
  'multi-win-with-a': [],
  'multi-win-twice': ['Skilled - Multiplayer'],
};

for (const [name, pops] of Object.entries(expectedPops)) {
  describe(name, () => {
    test('no other achievement pops', () => {
      const s = scenario(name);
      for (const cheevo of Object.values(set.achievements)) {
        if (pops.includes(cheevo.title)) continue;
        expect(runAchievement(cheevo, s).triggered, cheevo.title).toBe(false);
      }
    });
  });
}
