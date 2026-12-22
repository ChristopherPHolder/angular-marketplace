import { defineOptions, text } from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const REQUIREMENT = defineOptions({
  name: text('', 'What somebody needs to have, know or do'),
  why: text('', 'Why, in a sentence'),
});

export const REQUIREMENTS = defineOptions({
  title: heading('What you need for this'),
  field: text('requirements', 'Field with what this listing asks for'),
  always: lines(REQUIREMENT, 'What every listing asks for'),
  ready: text('You have everything you need', 'When all of it is ticked'),
  whenEmpty: whenEmpty(),
});

export const requirementsSettings = settingsOf(REQUIREMENTS);
