import { COLOR_NAMES, ColorName, NightName, Theme } from './read-theme';

export const nightNameOf = (name: ColorName): NightName => `night-${name}`;

/** Markets without a color for the night look the same all day. */
export const hasNight = (theme: Theme) =>
  COLOR_NAMES.some((name) => theme[nightNameOf(name)]);

/** The theme people see whose device is dark. A color without one for the night stays. */
export function atNight(theme: Theme): Theme {
  const night = COLOR_NAMES.flatMap((name) => {
    const color = theme[nightNameOf(name)];
    return color ? [[name, color] as const] : [];
  });
  return { ...byDay(theme), ...Object.fromEntries(night) };
}

/** Without what is only for the night. */
export function byDay(theme: Theme): Theme {
  return Object.fromEntries(
    Object.entries(theme).filter(([name]) => !name.startsWith('night-')),
  );
}
