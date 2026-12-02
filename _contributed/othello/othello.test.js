import {describe, test, expect} from 'vitest';
import {loadScenario, runAchievement} from 'cruncheevos-playtest/testing';
import set from './othello.js';

const achievement = (title) => Object.values(set.achievements).find((a) => a.title === title);
// Recordings are large, load each one only once
const scenarios = (new Map);
const scenario = (name) => {
  if (!scenarios.has(name)) scenarios.set(name, loadScenario(new URL(`./scenarios/${name}`, import.meta.url)));
  return scenarios.get(name);
};

const DRAW = 'black-against-cpu2-draw';
const WHITE_WIN = 'white-against-cpu1-win-0-58';
const BLACK_WIN_REPLAY = 'black-against-cpu1-win-replay';
const LOSS = 'black-against-cpu2-loss';
const EDIT = 'black-against-cpu1-edit';
const EDIT_CORNERS = 'black-against-cpu2-edit-corners';
const EDIT_ENDGAME = 'black-against-cpu2-all-corners';
const COM4_WIN = 'black-against-cpu4-win';
const TIME_OUT = 'black-against-cpu4-timeout';

const board = 0xcce8;
const levels = ['Beginner', 'Intermediate', 'Expert', 'Master'];
const winTitles = levels.flatMap((level) => [`${level} (Black)`, `${level} (White)`]);

const boardAt = (s, frame) => Array.from({length: 64}, (_, i) => s.valueAt(frame, board + i));

// Supremacy reads single cells of the board after the count animation
describe('Count animation', () => {
  test('fills the board with black discs from cell 0 and white discs from cell 63 (32:32)', () => {
    const s = scenario(DRAW);
    const cells = boardAt(s, s.marker('result'));

    expect(cells.slice(0, 32).every((v) => v === 1)).toBe(true);
    expect(cells.slice(32).every((v) => v === 2)).toBe(true);
  });

  test('leaves the cells of missing discs empty (0:58)', () => {
    const s = scenario(WHITE_WIN);
    const cells = boardAt(s, s.marker('result'));

    expect(cells.slice(0, 6).every((v) => v === 0)).toBe(true);
    expect(cells.slice(6).every((v) => v === 2)).toBe(true);
  });
});

describe('Win versus a COM', () => {
  test('pops on the result screen of a second game, after changing colour and COM in the main menu', () => {
    const s = scenario(WHITE_WIN);
    const result = runAchievement(achievement('Beginner (White)'), s);

    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('result'));
  });

  test('does not pop for other COM levels or the other colour', () => {
    const s = scenario(WHITE_WIN);
    for (const title of winTitles) {
      if (title === 'Beginner (White)') continue;
      expect(runAchievement(achievement(title), s).triggered).toBe(false);
    }
  });

  test('does not pop for a draw', () => {
    const s = scenario(DRAW);
    for (const title of winTitles) {
      expect(runAchievement(achievement(title), s).triggered).toBe(false);
    }
  });

  test('pops on the result screen of a win with black', () => {
    const s = scenario(BLACK_WIN_REPLAY);
    const result = runAchievement(achievement('Beginner (Black)'), s);

    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('result'));
  });

  test('does not pop on the result screen of the replay', () => {
    const s = scenario(BLACK_WIN_REPLAY);
    const replay = s.slice(s.marker('replay-start'), s.lastFrame);

    expect(runAchievement(achievement('Beginner (Black)'), replay).triggered).toBe(false);
  });

  test('pops on the result screen of a win versus COM4', () => {
    const s = scenario(COM4_WIN);
    expect(runAchievement(achievement('Master (Black)'), s).triggeredFrame).toBe(s.marker('result'));
  });

  test('does not pop for other COM levels after a win versus COM4', () => {
    const s = scenario(COM4_WIN);
    for (const title of winTitles) {
      if (title === 'Master (Black)') continue;
      expect(runAchievement(achievement(title), s).triggered).toBe(false);
    }
  });

  test('does not pop when the COM wins', () => {
    for (const name of [LOSS, TIME_OUT]) {
      const s = scenario(name);
      for (const title of winTitles) {
        expect(runAchievement(achievement(title), s).triggered).toBe(false);
      }
    }
  });

  test('does not pop for a win after EDIT in the in-game menu', () => {
    for (const name of [EDIT, EDIT_ENDGAME]) {
      const s = scenario(name);
      for (const title of winTitles) {
        expect(runAchievement(achievement(title), s).triggered).toBe(false);
      }
    }
  });
});

describe('Just a Draw', () => {
  const cheevo = achievement('Just a Draw');

  test('pops on the result screen of a draw versus COM 2 (ticket 107357)', () => {
    const s = scenario(DRAW);
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.marker('game-start'))).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('result'));
  });

  test('does not pop for a win or a loss', () => {
    expect(runAchievement(cheevo, scenario(WHITE_WIN)).triggered).toBe(false);
    expect(runAchievement(cheevo, scenario(LOSS)).triggered).toBe(false);
  });
});

describe('Supremacy', () => {
  const cheevo = achievement('Supremacy');

  test('pops on the result screen of a 58:0 win with white and a 58:6 win with black', () => {
    for (const name of [WHITE_WIN, COM4_WIN]) {
      const s = scenario(name);
      expect(runAchievement(cheevo, s).triggeredFrame).toBe(s.marker('result'));
    }
  });

  test('does not pop for a draw (32 discs)', () => {
    expect(runAchievement(cheevo, scenario(DRAW)).triggered).toBe(false);
  });

  test('does not pop for a 42:22 win', () => {
    expect(runAchievement(cheevo, scenario(BLACK_WIN_REPLAY)).triggered).toBe(false);
  });

  test('does not pop for a 5:0 win after EDIT', () => {
    expect(runAchievement(cheevo, scenario(EDIT)).triggered).toBe(false);
  });

  test('does not pop when the human runs out of time', () => {
    expect(runAchievement(cheevo, scenario(TIME_OUT)).triggered).toBe(false);
  });
});

describe('Corner Master', () => {
  const cheevo = achievement('Corner Master');

  test('does not pop when the human gets only some corners', () => {
    for (const name of [WHITE_WIN, DRAW, BLACK_WIN_REPLAY, LOSS, COM4_WIN]) {
      expect(runAchievement(cheevo, scenario(name)).triggered).toBe(false);
    }
  });

  // Synthetic: the EDIT endgame with the game state patched to a new game
  test('pops when the last corner is taken', () => {
    const s = scenario('black-against-cpu2-all-corners-synthetic');
    const result = runAchievement(cheevo, s);

    expect(result.stateAt(s.firstFrame + 1)).toBe('active');
    expect(result.triggeredFrame).toBe(s.marker('last-corner'));
  });

  test('does not pop when the corners are placed in EDIT', () => {
    expect(runAchievement(cheevo, scenario(EDIT_CORNERS)).triggered).toBe(false);
  });

  test('does not pop when the last corner is taken in a game set up with EDIT', () => {
    expect(runAchievement(cheevo, scenario(EDIT_ENDGAME)).triggered).toBe(false);
  });
});

describe('Pass!!', () => {
  const cheevo = achievement('Pass!!');

  test('pops on the second move in a row after the COM had to pass', () => {
    for (const name of [WHITE_WIN, BLACK_WIN_REPLAY, COM4_WIN]) {
      const s = scenario(name);
      expect(runAchievement(cheevo, s).triggeredFrame).toBe(s.marker('second-move'));
    }
  });

  test('does not pop when the human has to pass', () => {
    expect(runAchievement(cheevo, scenario(DRAW)).triggered).toBe(false);
  });

  test('does not pop in a game without a pass', () => {
    expect(runAchievement(cheevo, scenario(LOSS)).triggered).toBe(false);
  });
});

describe('Cheater', () => {
  const cheevo = achievement('Cheater');

  test('pops when a disc is changed in EDIT', () => {
    for (const name of [EDIT, EDIT_CORNERS]) {
      const s = scenario(name);
      const result = runAchievement(cheevo, s);

      expect(result.stateAt(s.marker('edit-start'))).toBe('active');
      expect(result.triggeredFrame).toBe(s.marker('disc-placed'));
    }
  });

  test('does not pop in normal games', () => {
    for (const name of [DRAW, WHITE_WIN, BLACK_WIN_REPLAY, LOSS, COM4_WIN, TIME_OUT]) {
      expect(runAchievement(cheevo, scenario(name)).triggered).toBe(false);
    }
  });
});
