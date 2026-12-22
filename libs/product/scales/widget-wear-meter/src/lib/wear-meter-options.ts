import {
  anyNumber,
  defineOptions,
  text,
  wholeNumber,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const ANY = { standard: 0, min: -1e9, max: 1e9 };

const PART = defineOptions({
  name: text('', 'Part, or nothing for the name of the field'),
  field: text('', 'Field that holds what was measured'),
  fresh: anyNumber(ANY, 'When it is new'),
  worn: anyNumber(ANY, 'When it has to be replaced'),
  perYear: anyNumber(
    { ...ANY, min: 0 },
    'What a year of normal use takes away or adds, or 0',
  ),
});

export const WEAR_METER = defineOptions({
  title: heading('How much is left'),
  parts: lines(PART, 'What wears out'),
  soonBelow: wholeNumber(
    { standard: 25, min: 0, max: 90 },
    'Say “soon” below this many percent',
  ),
  asks: yesNo(true, 'People can say how much they will use it'),
  whenEmpty: whenEmpty(),
});

export type WearPart = (typeof WEAR_METER)['standard']['parts'][number];

export const wearMeterSettings = settingsOf(WEAR_METER);
