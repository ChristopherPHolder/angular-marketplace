import {
  STANDARD_COLORS,
  atNight,
  findContrastProblems,
} from '@marketplace/core/theming/util';
import { forTheNight, paletteFrom } from './palette';

describe(paletteFrom, () => {
  it.each(['#1f5eff', '#ffe600', '#000000', '#ffffff', '#7f7f7f', '#ff69b4'])(
    'can be read by everybody, whatever comes in: %s',
    (main) => {
      for (const mood of ['light', 'dark'] as const)
        for (const tint of [0, 0.5, 1])
          expect(
            findContrastProblems(paletteFrom(main, { mood, tint })),
          ).toEqual([]);
    },
  );

  it('keeps a main color that works', () => {
    expect(paletteFrom('#0f766e')['color-primary']).toBe('#0f766e');
  });

  it('only takes grays without a tint', () => {
    expect(paletteFrom('#8f1d2c', { tint: 0 })['color-background']).toBe(
      STANDARD_COLORS['color-background'],
    );
  });
});

describe(forTheNight, () => {
  it('changes nothing by day', () => {
    const night = paletteFrom('#0f766e', { mood: 'dark' });
    const theme = { 'color-primary': '#0f766e', ...forTheNight(night) };

    expect(theme['color-primary']).toBe('#0f766e');
    expect(atNight(theme)).toEqual(night);
  });
});
