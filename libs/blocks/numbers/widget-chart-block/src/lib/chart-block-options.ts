import {
  anyNumber,
  defineOptions,
  listOf,
  oneOf,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';

const POINT = defineOptions({
  label: text('', 'Label'),
  value: anyNumber({ standard: 0, min: -1e9, max: 1e9 }, 'Value'),
});

export const CHART_BLOCK = defineOptions({
  title: text('How we have grown', 'Heading'),
  measure: text('Orders', 'What is measured'),
  rows: listOf(
    POINT,
    'Points',
    { item: 'Point {number}', add: 'Add a point', remove: 'Remove this point' },
    () => ({ label: '', value: 0 }),
    [
      { label: '2022', value: 420 },
      { label: '2023', value: 910 },
      { label: '2024', value: 1700 },
      { label: '2025', value: 2600 },
    ],
  ),
  as: oneOf(
    {
      line: 'A line',
      bars: 'Bars',
      donut: 'Parts of a ring',
      ranking: 'The largest first',
    },
    'How they are drawn',
  ),
  what: text('What', 'What each of them is, where the largest comes first'),
  shares: yesNo(false, 'Say how much of the whole each is'),
  isMoney: yesNo(false, 'They are amounts of money'),
});
