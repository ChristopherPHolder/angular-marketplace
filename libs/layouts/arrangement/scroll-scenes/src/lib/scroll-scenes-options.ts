import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const SCROLL_SCENES_OPTIONS = defineOptions({
  effect: oneOf(
    {
      none: 'Without movement',
      fade: 'Fade in',
      slide: 'Slide up',
      scale: 'Grow',
    },
    'How a scene appears',
    'fade',
  ),
  height: oneOf(
    {
      content: 'As high as its widget',
      most: 'Most of the screen',
      full: 'The full screen',
    },
    'Height of a scene',
    'most',
  ),
  guide: yesNo(true, 'Show where you are'),
});

/** As a share of the screen. */
export const SCENE_HEIGHTS = { content: 0, most: 75, full: 100 } as const;
