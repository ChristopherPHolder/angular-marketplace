import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, beside, shown, table } from './parts';

/** Food by the case, for people who sell it on or cook with it. */
export const grocery: ListingType = {
  label: 'Groceries',
  attributes: [
    attribute('shelf', 'Shelf', 'single-choice', {
      options: ['Dry goods', 'Dairy', 'Fresh', 'Drinks', 'Frozen'],
      filter: 'list',
      required: true,
    }),
    attribute('brand', 'Brand', 'person-or-company', {
      settings: { who: 'brand' },
      filter: 'list',
      onCard: true,
    }),
    attribute('per-kilo', 'Price per kilogram', 'price', {
      settings: { per: ['kg'] },
      onCard: true,
    }),
    attribute('case-size', 'In one case', 'number', {
      settings: { format: 'count' },
      filter: 'range',
      onCard: true,
    }),
    attribute('minimum-order', 'Smallest order', 'number', {
      settings: { format: 'count' },
      group: 'Ordering',
    }),
    attribute('lead-time', 'Days until it arrives', 'number', {
      group: 'Ordering',
    }),
    table(
      'delivery-areas',
      'Where it is delivered',
      [
        { name: 'area', label: 'Postcodes', required: true },
        { name: 'days', label: 'Delivery days' },
        { name: 'orders-until', label: 'Order until' },
      ],
      { group: 'Ordering' },
    ),
    attribute('barcode', 'Barcode', 'barcode', { group: 'Ordering' }),
    attribute('case-weight', 'Weight of a case', 'measurement', {
      unit: 'kg',
      settings: {
        note: 'Takes two people to carry',
        noteFrom: 25,
        noteTo: 100,
      },
      group: 'Ordering',
    }),
    attribute('best-before', 'Best before', 'date', { filter: 'range' }),
    attribute('origin', 'From', 'country', { filter: 'list' }),
    attribute('diet', 'Good for', 'multiple-choice', {
      options: ['Vegan', 'Vegetarian', 'Gluten-free', 'Lactose-free'],
      filter: 'list',
      group: 'What is in it',
    }),
    attribute('ingredients', 'Ingredients', 'text', {
      settings: { format: 'long' },
      group: 'What is in it',
    }),
    attribute('traces', 'May contain traces of', 'text', {
      group: 'What is in it',
    }),
    attribute('portion', 'One portion', 'measurement', {
      unit: 'g',
      group: 'What is in it',
    }),
    table(
      'nutrition',
      'Nutrition',
      [
        {
          name: 'what',
          label: 'Nutrient',
          options: [
            'Energy',
            'Fat',
            'of which saturated',
            'Carbohydrates',
            'of which sugar',
            'Fibre',
            'Protein',
            'Salt',
          ],
          required: true,
        },
        { name: 'amount', label: 'Per 100 g', required: true },
      ],
      { group: 'What is in it' },
    ),
    attribute('organic', 'Organic', 'yes-or-no', {
      filter: 'yes-no',
      group: 'What is in it',
    }),
    table(
      'stored-with',
      'What it can be stored with',
      [
        { name: 'with', label: 'Next to', required: true },
        { name: 'how', label: 'Goes', options: ['yes', 'careful', 'no'] },
        { name: 'why', label: 'Why' },
      ],
      { group: 'Keeping it' },
    ),
    attribute('volume', 'Volume', 'measurement', { unit: 'l' }),
    attribute('certificates', 'Certificates', 'certificate', {
      options: ['Food safety', 'Organic farming'],
    }),
  ],
  slots: {
    main: [
      below(
        shown('compatibility/code-lookup', {
          title: 'Do we deliver to you?',
          field: 'delivery-areas',
          reads: 'areas',
          asks: 'Your postcode',
          example: '1072',
          found: 'Yes, we come to you',
          notFound: 'Not yet. Ask us, we often find a way',
          remembers: true,
        }),
      ),
      beside(
        shown('facts/share-of-a-day', { field: 'nutrition' }),
        shown('labels/ingredient-list', {
          avoided: [
            { name: 'Gluten', words: ['wheat', 'barley', 'rye', 'oat'] },
            { name: 'Milk', words: ['cream', 'whey', 'butter'] },
            { name: 'Nuts', words: ['almond', 'hazelnut', 'walnut'] },
            { name: 'Soy', words: ['soya'] },
            { name: 'Celery', words: [] },
          ],
        }),
      ),
      below(
        shown('compatibility/combination-check', {
          title: 'Can it share a shelf?',
          field: 'stored-with',
          asks: 'What else is in the storeroom?',
        }),
      ),
    ],
  },
};
