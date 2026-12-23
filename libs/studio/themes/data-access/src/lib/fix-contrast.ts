import {
  ContrastProblem,
  STANDARD_COLORS,
  Theme,
  atNight,
  byDay,
  findContrastProblems,
  nightNameOf,
} from '@marketplace/core/theming/util';
import { makeReadable } from '@marketplace/toolkit/colors';

/** The same color, as much darker or lighter as it takes to read it. */
export function fixContrast(theme: Theme, problem: ContrastProblem): Theme {
  const { color, on, needed } = problem;
  const shown = problem.atNight ? atNight(theme) : byDay(theme);
  const colors = { ...STANDARD_COLORS, ...shown };
  const readable = makeReadable(colors[color], colors[on], needed);
  return { ...theme, [problem.atNight ? nightNameOf(color) : color]: readable };
}

/** One color can be hard to read in two places, and a button's text depends on the button. */
export function fixAllContrasts(theme: Theme): Theme {
  let fixed = theme;
  for (let round = 0; round < 5; round++) {
    const problems = findContrastProblems(fixed);
    if (!problems.length) break;
    fixed = problems.reduce(fixContrast, fixed);
  }
  return fixed;
}
