import { Options } from '@marketplace/core/configuration/util';

const WIDTH_CHOICES = ['narrow', 'medium'] as const;
const MENUS = ['corner', 'footer'] as const;

export interface DistractionFreeOptions {
  readonly width: (typeof WIDTH_CHOICES)[number];
  readonly menu: (typeof MENUS)[number];
}

export const DISTRACTION_FREE_DEFAULTS: DistractionFreeOptions = {
  width: 'narrow',
  menu: 'corner',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readDistractionFreeOptions({
  width,
  menu,
}: Options): DistractionFreeOptions {
  return {
    width:
      WIDTH_CHOICES.find((known) => known === width) ??
      DISTRACTION_FREE_DEFAULTS.width,
    menu:
      MENUS.find((known) => known === menu) ?? DISTRACTION_FREE_DEFAULTS.menu,
  };
}
