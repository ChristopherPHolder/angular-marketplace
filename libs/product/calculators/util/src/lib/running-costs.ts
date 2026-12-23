import {
  anyNumber,
  defineOptions,
  oneOf,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';
import { questions } from './questions';
import { yearlyLines } from './yearly';

/** What `running-costs` can be given. The page over the years counts the same. */
export const RUNNING_COSTS = defineOptions({
  title: heading('What it costs to run'),
  asks: questions(),
  costs: yearlyLines('What it costs every year'),
  period: oneOf({ year: 'A year', month: 'A month' }, 'What it shows first'),
  losesEachYear: anyNumber(
    { standard: 0, min: 0, max: 90 },
    'How many percent of its value it loses every year',
  ),
  note: text('', 'What isn’t counted, or where the numbers come from'),
  linksToAll: yesNo(true, 'Links to everything it costs over the years'),
  whenEmpty: whenEmpty(),
});
