import { defineOptions, yesNo } from '@marketplace/core/layout/util';

export const SEARCH_FIRST_OPTIONS = defineOptions({
  shortcut: yesNo(true, 'Press / to search on large screens'),
});
