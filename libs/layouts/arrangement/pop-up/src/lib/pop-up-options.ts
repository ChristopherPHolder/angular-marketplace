import {
  defineOptions,
  oneOf,
  text,
  wholeNumber,
} from '@marketplace/core/layout/util';

export const POP_UP_OPTIONS = defineOptions({
  label: text(
    '',
    'Text on the button (empty takes the name of the first widget)',
  ),
  opens: oneOf(
    { 'by-button': 'With a button', 'by-itself': 'By itself' },
    'How it opens',
  ),
  delay: wholeNumber(
    { standard: 10, min: 0, max: 60 },
    'Seconds before it opens by itself',
  ),
  // On a phone it always fills the screen.
  size: oneOf(['small', 'medium', 'large'], 'Size', 'medium'),
});

/** In pixels. */
export const POP_UP_WIDTHS = { small: 400, medium: 560, large: 860 } as const;
