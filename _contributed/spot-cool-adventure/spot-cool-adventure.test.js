import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './spot-cool-adventure.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
const scenario = (name) => loadScenario(new URL(`./scenarios/${name}`, import.meta.url));

describe('Perfect Bonus', () => {
  const cheevo = achievement('Perfect Bonus');

  test('pops when the 4th caught heart is added at the end of the bonus round', () => {
    const s = scenario('bonus-4-hearts');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('extra-life'))).toBe('active');
    expect(result.triggered).toBe(true);
    expect(result.triggeredFrame).toBe(s.marker('fourth-heart'));
  });

  test('does not pop with only 3 hearts caught', () => {
    const s = scenario('bonus-3-hearts');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('third-heart'))).toBe('active');
    expect(result.triggered).toBe(false);
  });

  // Ticket 102084: popped in a level when the hearts changed
  test('does not pop when picking up a heart in a level', () => {
    const s = scenario('normal-pickup-heart');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('heart-pickup'))).toBe('active');
    expect(result.triggered).toBe(false);
  });
});
