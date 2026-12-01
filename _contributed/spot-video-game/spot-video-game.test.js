import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './spot-video-game.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('Win with less than 30 moves', () => {
  const cheevo = achievement('Speedie');

  // Ticket 102090: for one frame, the scores read 1-0 while the game is still running
  test('does not pop in the middle of a Level 1 CPU game', () => {
    const s = scenario('speedie-play-game');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('game-start'))).toBe('primed');
    expect(result.triggered).toBe(false);
  });

  // Both games have the same score glitch, and are won after the move limit
  for (const name of ['speedie-win-game', 'speedie-win-game2']) {
    test(`does not pop when winning with too many moves (${name})`, () => {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('game-start'))).toBe('primed');
      expect(result.stateAt(s.marker('score-glitch'))).toBe('primed');
      expect(result.stateAt(s.marker('move-limit'))).toBe('paused');
      expect(result.stateAt(s.marker('game-won'))).toBe('paused');
      expect(result.triggered).toBe(false);
    });
  }

  test('pops when the CPU is wiped out', () => {
    const s = scenario('speedie-win-game-different-cpu-level');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('game-start'))).toBe('primed');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('wiped-out'));
  });
});
