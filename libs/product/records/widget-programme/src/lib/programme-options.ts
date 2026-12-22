import { defineOptions, text } from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';

export const PROGRAMME = defineOptions({
  title: heading('Programme'),
  field: text('programme', 'Field with a table, a line for every item'),
  part: text(
    '',
    'Its column with the part an item belongs to, if there is one',
  ),
  what: text(
    '',
    'Its column with the item, or nothing for the first other one',
  ),
  minutes: text('', 'Its column with how many minutes it takes'),
  startsAt: text('', 'Field that holds when it starts, to work out the times'),
  whenEmpty: whenEmpty(),
});

export type ProgrammeOptions = (typeof PROGRAMME)['standard'];

export const programmeSettings = settingsOf(PROGRAMME);
