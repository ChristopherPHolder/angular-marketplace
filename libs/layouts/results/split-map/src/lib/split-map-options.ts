import {
  defineOptions,
  oneOf,
  wholeNumber,
} from '@marketplace/core/layout/util';

export const SPLIT_MAP_OPTIONS = defineOptions({
  mapSide: oneOf(['start', 'end'], 'Side of the map on large screens', 'end'),
  mapShare: wholeNumber(
    { standard: 50, min: 30, max: 70, step: 5 },
    'Share of the map on large screens, in percent',
  ),
  sheet: oneOf(
    ['peek', 'half', 'full'],
    'How far the list is pulled up on phones',
    'half',
  ),
});
