import { defineOptions, oneOf, text } from '@marketplace/core/layout/util';

export const DRAWER_OPTIONS = defineOptions({
  label: text(
    '',
    'Text on the button (empty takes the name of the first widget)',
  ),
  // On a phone it always comes from below.
  side: oneOf(['start', 'end'], 'Side it comes from', 'end'),
  width: oneOf(['narrow', 'medium', 'wide'], 'Width', 'medium'),
  phoneHeight: oneOf(
    { half: 'Half of the screen', most: 'Most of the screen' },
    'Height on a phone',
  ),
});

/** In pixels. */
export const DRAWER_WIDTHS = { narrow: 320, medium: 420, wide: 640 } as const;
