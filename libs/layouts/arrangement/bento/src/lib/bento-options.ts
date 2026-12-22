import {
  defineOptions,
  distance,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';

export const BENTO_OPTIONS = defineOptions({
  gap: distance(),
  lead: oneOf(['start', 'end'], 'Side of the largest tile'),
  rowHeight: wholeNumber(
    { standard: 180, min: 80, max: 480 },
    'Height of a row, in pixels',
  ),
  framed: yesNo(true, 'Give every tile a background'),
});
