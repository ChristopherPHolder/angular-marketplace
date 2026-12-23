import {
  defineOptions,
  oneOf,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const CODE_LOOKUP = defineOptions({
  title: heading('Is it the right one?'),
  field: text('codes', 'Field with the codes, such as a table'),
  column: text('', 'Column with the codes. The first one, if empty'),
  reads: oneOf(
    {
      codes: 'Part numbers, article numbers and the like',
      areas: 'Postcodes, also from one to another',
    },
    'What the codes are',
  ),
  asks: text('Your number', 'What people are asked for'),
  example: text('', 'An example'),
  found: text('Yes, that is this one', 'When it is among them'),
  notFound: text('No, that is a different one', 'When it isn’t'),
  remembers: yesNo(false, 'Remember it for the next listing'),
  whenEmpty: whenEmpty(),
});

export const codeLookupSettings = settingsOf(CODE_LOOKUP);
