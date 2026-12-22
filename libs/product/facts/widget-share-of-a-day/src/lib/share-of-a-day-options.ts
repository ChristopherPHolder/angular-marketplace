import {
  anyNumber,
  defineOptions,
  text,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, lines, whenEmpty } from '@marketplace/product/basics/util';

const NEED = defineOptions({
  name: text('', 'What'),
  amount: text('', 'How much of it in a day, such as 70 g'),
});

/** What an adult of average size needs, as printed on packages in Europe. */
const USUAL_NEEDS = [
  { name: 'Energy', amount: '2000 kcal' },
  { name: 'Fat', amount: '70 g' },
  { name: 'of which saturated', amount: '20 g' },
  { name: 'Carbohydrates', amount: '260 g' },
  { name: 'of which sugar', amount: '90 g' },
  { name: 'Protein', amount: '50 g' },
  { name: 'Salt', amount: '6 g' },
];

export const SHARE_OF_A_DAY = defineOptions({
  title: heading('What is in it'),
  field: text('nutrition-values', 'Field with a table: what, and how much'),
  per: anyNumber(
    { standard: 100, min: 0.001, max: 1e6 },
    'The amounts in the table are for this many',
  ),
  unit: text('g', 'Unit of that'),
  portion: text('portion', 'Field that holds the size of a portion'),
  pack: text('content', 'Field that holds how much there is altogether'),
  needs: lines(NEED, 'What somebody needs in a day', USUAL_NEEDS),
  whenEmpty: whenEmpty(),
});

export const shareOfADaySettings = settingsOf(SHARE_OF_A_DAY);
