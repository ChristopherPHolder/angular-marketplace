import { Options } from '@marketplace/core/configuration/util';

/** What a market can choose about scroll scenes. */
export interface ScrollScenesOptions {
  /** How a scene appears while it scrolls into view. */
  readonly effect: 'none' | 'fade' | 'slide' | 'scale';
  /** How much of the screen a scene fills at least. */
  readonly height: 'content' | 'most' | 'full';
  /** Show which scene is in view, with a way to the others. */
  readonly guide: boolean;
}

export const SCROLL_SCENES_DEFAULTS: ScrollScenesOptions = {
  effect: 'fade',
  height: 'most',
  guide: true,
};

/** Configuration may hold anything. What we can't use becomes the default. */
export function readScrollScenesOptions(options: Options): ScrollScenesOptions {
  const defaults = SCROLL_SCENES_DEFAULTS;
  return {
    effect: oneOf(
      options['effect'],
      ['none', 'fade', 'slide', 'scale'],
      defaults.effect,
    ),
    height: oneOf(
      options['height'],
      ['content', 'most', 'full'],
      defaults.height,
    ),
    guide: yesOrNo(options['guide'], defaults.guide),
  };
}

/** As a share of the screen. */
export const SCENE_HEIGHTS: Readonly<
  Record<ScrollScenesOptions['height'], number>
> = { content: 0, most: 75, full: 100 };

function oneOf<T extends string>(
  value: unknown,
  choices: readonly T[],
  otherwise: T,
): T {
  return choices.find((choice) => choice === value) ?? otherwise;
}

function yesOrNo(value: unknown, otherwise: boolean): boolean {
  return typeof value === 'boolean' ? value : otherwise;
}
