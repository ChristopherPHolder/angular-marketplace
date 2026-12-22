import {
  defineOptions,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const SPLIT_SCREEN_OPTIONS = defineOptions({
  share: wholeNumber(
    { standard: 50, min: 30, max: 70, step: 5 },
    'Share of the page, in percent',
  ),
  asideFirst: yesNo(false, 'Put the second half first'),
});
