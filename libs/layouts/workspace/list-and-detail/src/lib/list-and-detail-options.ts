import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const LIST_AND_DETAIL_OPTIONS = defineOptions({
  listWidth: oneOf(
    ['narrow', 'medium', 'wide'],
    'Width of the list on large screens',
    'medium',
  ),
  showMenu: yesNo(true, 'Start with the menu open on large screens'),
});
