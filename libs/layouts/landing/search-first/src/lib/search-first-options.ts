import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const SEARCH_FIRST_OPTIONS = defineOptions({
  // The bottom is where a thumb can reach it.
  searchAt: oneOf(['top', 'bottom'], 'Where the search is on phones', 'bottom'),
  shortcut: yesNo(true, 'Press / to search on large screens'),
});
