import {
  findContrastProblems,
  nightNameOf,
} from '@marketplace/core/theming/util';
import { fixAllContrasts, fixContrast } from './fix-contrast';

describe(fixContrast, () => {
  it('changes the color, not what is behind it', () => {
    const theme = { 'color-text': '#bbbbbb', 'color-background': '#ffffff' };
    const [problem] = findContrastProblems(theme);

    const fixed = fixContrast(theme, problem);

    expect(fixed['color-background']).toBe('#ffffff');
    expect(fixed['color-text']).not.toBe('#bbbbbb');
  });

  it('leaves the day alone when the night is hard to read', () => {
    const night = nightNameOf('color-background');
    const theme = { [night]: '#111111' };
    const [problem] = findContrastProblems(theme);

    const fixed = fixContrast(theme, problem);

    expect(Object.keys(fixed).every((name) => name.startsWith('night-'))).toBe(
      true,
    );
  });
});

describe(fixAllContrasts, () => {
  it('goes on until everybody can read everything', () => {
    const theme = {
      'color-primary': '#ffe600',
      'color-on-primary': '#ffffff',
      'color-text-muted': '#aaaaaa',
      'color-surface': '#dddddd',
    };

    expect(findContrastProblems(fixAllContrasts(theme))).toEqual([]);
  });

  it('touches nothing that is fine', () => {
    const theme = { 'color-primary': '#0f766e' };

    expect(fixAllContrasts(theme)).toBe(theme);
  });
});
