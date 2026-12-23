import type { Examples } from './examples';

/** Something for every shelf, with what the law wants on its label. */
export const GROCERY: Examples = {
  shelf: ['Dry goods', 'Dairy', 'Fresh', 'Drinks', 'Frozen'],
  'delivery-areas': [
    [
      '1000-1299 | Monday, Wednesday and Friday | 18:00 the day before',
      '1300-1999 | Tuesday and Thursday | 14:00 the day before',
    ],
    ['1000-1199 | Every working day | 20:00 the day before'],
    ['1000-1299 | Every working day | 22:00 the day before'],
    [
      '1000-1999 | Tuesday and Friday | 12:00 the day before',
      '2000-2999 | Friday | Wednesday, 12:00',
    ],
    undefined,
  ],
  'case-weight': [
    { value: 12, unit: 'kg' },
    { value: 9.6, unit: 'kg' },
    { value: 8, unit: 'kg' },
    { value: 18.5, unit: 'kg' },
    { value: 10, unit: 'kg' },
  ],
  diet: [
    ['Vegan', 'Vegetarian'],
    ['Vegetarian', 'Gluten-free'],
    ['Vegan', 'Vegetarian', 'Gluten-free', 'Lactose-free'],
    ['Vegan', 'Vegetarian', 'Gluten-free', 'Lactose-free'],
    ['Vegetarian'],
  ],
  ingredients: [
    'Whole oats, almonds, sunflower oil, honey, sea salt',
    'Milk, cream, cultures',
    undefined,
    'Water, apple juice (30%), carbonic acid',
    'Wheat flour, water, butter (milk), sugar, yeast, salt',
  ],
  traces: [
    'hazelnuts, soya',
    undefined,
    undefined,
    undefined,
    'almonds, sesame',
  ],
  portion: [
    { value: 45, unit: 'g' },
    { value: 150, unit: 'g' },
    { value: 120, unit: 'g' },
    { value: 250, unit: 'g' },
    { value: 60, unit: 'g' },
  ],
  nutrition: [
    [
      'Energy | 432 kcal',
      'Fat | 15 g',
      'of which saturated | 2.1 g',
      'Carbohydrates | 58 g',
      'of which sugar | 14 g',
      'Fibre | 8.4 g',
      'Protein | 11 g',
      'Salt | 0.4 g',
    ],
    [
      'Energy | 97 kcal',
      'Fat | 5 g',
      'of which saturated | 3.3 g',
      'Carbohydrates | 4.2 g',
      'of which sugar | 4.2 g',
      'Protein | 8.8 g',
      'Salt | 0.1 g',
    ],
    [
      'Energy | 52 kcal',
      'Fat | 0.2 g',
      'Carbohydrates | 11.4 g',
      'of which sugar | 10.3 g',
      'Fibre | 2.4 g',
      'Protein | 0.3 g',
    ],
    [
      'Energy | 14 kcal',
      'Carbohydrates | 3.3 g',
      'of which sugar | 3.2 g',
      'Salt | 0.02 g',
    ],
    [
      'Energy | 406 kcal',
      'Fat | 21 g',
      'of which saturated | 13 g',
      'Carbohydrates | 45 g',
      'of which sugar | 7.5 g',
      'Protein | 7.9 g',
      'Salt | 0.9 g',
    ],
  ],
  'stored-with': [
    [
      'Coffee and spices | careful | It takes on the smell. Keep the bags closed',
      'Cleaning products | no | Never in the same room',
      'Tins and jars | yes |',
    ],
    [
      'Raw meat | no | Always on a shelf of its own, further down',
      'Cut fruit | careful | Only with a lid on',
      'Cheese | yes |',
    ],
    [
      'Bananas | careful | They ripen faster next to each other',
      'Potatoes | no | They sprout sooner',
      'Leafy greens | no | They turn yellow within days',
      'Citrus fruit | yes |',
    ],
    [
      'Cleaning products | no | Never in the same room',
      'Tins and jars | yes |',
    ],
    ['Ice cream | yes |', 'Fish | careful | In a closed box, below the bread'],
  ],
};
