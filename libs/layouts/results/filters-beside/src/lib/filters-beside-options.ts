import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const FILTERS_BESIDE_OPTIONS = defineOptions({
  side: oneOf(['start', 'end'], 'Side of the filters'),
  summary: oneOf(
    { below: 'Below each other', beside: 'Beside each other' },
    'Heading and order on large screens',
  ),
  filters: oneOf(
    {
      'in-view': 'Stay in view and fold away',
      along: 'Scroll along, in a box',
    },
    'Filters on large screens',
  ),
  top: oneOf(['calm', 'none'], 'Room above'),
  filtersOpen: yesNo(true, 'Start with the filters open on large screens'),
});
