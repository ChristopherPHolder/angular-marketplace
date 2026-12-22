import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const OVERLAP_OPTIONS = defineOptions({
  // In a narrow place they are below.
  side: oneOf(['start', 'end'], 'Side of the widget on top', 'end'),
  align: oneOf(
    { start: 'Top', center: 'Middle', end: 'Bottom' },
    'Height of the widget on top',
    'center',
  ),
  overlap: oneOf(
    { small: 'A little', medium: 'Clearly', large: 'A lot' },
    'How far they overlap',
    'medium',
  ),
  framed: yesNo(true, 'Give the widget on top a background'),
});

/** How far they lie over the first: sideways in columns out of twelve, and upwards in pixels. */
export const OVERLAPS = {
  small: { columns: 1, pixels: 24 },
  medium: { columns: 2, pixels: 56 },
  large: { columns: 4, pixels: 112 },
} as const;
