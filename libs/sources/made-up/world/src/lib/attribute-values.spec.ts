import type { AttributeDefinition } from '@marketplace/core/catalog/util';
import { filtersOf, matchesFilters } from '@marketplace/core/catalog/util';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
import { attributeValue } from './attribute-values';
import { Chance } from './chance';
import { CITIES } from './made-up-names';
import { makeWorld } from './world';

const { now } = fixedClock();
const about = {
  price: { amount: 480, currency: 'EUR' },
  city: CITIES[0],
  brand: 'Velmora',
  model: 'Comet 3',
  motif: 'shirt',
  per: 'once',
  today: now(),
  language: 'en',
} as const;
const word = expect.any(String);
const number = expect.any(Number);
const clock = expect.stringMatching(/^\d\d:\d\d$/);
const day = expect.stringMatching(/^\d{4}-\d\d-\d\d$/);
const from = (...options: string[]) =>
  expect.stringMatching(new RegExp(`^(${options.join('|')})$`));

/** In the shapes the libraries in `fields/` read. */
const SHAPES: readonly (readonly [
  string,
  Partial<AttributeDefinition>,
  unknown,
])[] = [
  ['text', {}, word],
  ['text', { settings: { format: 'long' } }, word],
  [
    'text',
    { settings: { format: 'code' } },
    expect.stringMatching(/^[A-Z]{2}-\d{6}$/),
  ],
  ['number', {}, number],
  ['number', { settings: { format: 'percent' } }, number],
  ['duration', { unit: 'h' }, number],
  ['measurement', { unit: 'kW' }, { value: number, unit: 'kW' }],
  ['measurement', { settings: { away: true } }, { value: number, unit: 'km' }],
  ['price', {}, { amount: 480, currency: 'EUR' }],
  [
    'price',
    { settings: { range: true } },
    { amount: 432, to: 576, currency: 'EUR' },
  ],
  [
    'price',
    { settings: { per: ['kg'] } },
    { amount: 480, currency: 'EUR', per: 'kg' },
  ],
  [
    'price',
    { label: 'Rent', settings: { per: ['month'] } },
    { amount: 480, currency: 'EUR', per: 'month' },
  ],
  ['rating', {}, { value: number, count: number }],
  ['yes-or-no', {}, expect.any(Boolean)],
  ['single-choice', { options: ['Gas', 'Wood'] }, from('Gas', 'Wood')],
  ['size', { options: ['38', '39'] }, from('38', '39')],
  ['grade', { options: ['A', 'B'] }, from('A', 'B')],
  ['grade', { settings: { coloured: true } }, expect.stringMatching(/^[A-E]$/)],
  ['multiple-choice', { options: ['Lift'] }, ['Lift']],
  ['colour', { options: ['Navy'] }, 'Navy'],
  [
    'language',
    {},
    expect.arrayContaining([expect.stringMatching(/^[a-z]{2}$/)]),
  ],
  ['country', {}, 'AT'],
  ['place', {}, { name: 'Eastmere', country: 'AT' }],
  [
    'address',
    {},
    { street: word, postcode: '1020', town: 'Eastmere', country: 'AT' },
  ],
  [
    'place',
    { settings: { exact: true } },
    { latitude: 44.12, longitude: -30.21 },
  ],
  ['phone-number', {}, expect.stringMatching(/^\+447700900\d{3}$/)],
  ['email-address', {}, expect.stringMatching(/^\S+@mail\.invalid$/)],
  ['link', {}, { url: 'https://more.invalid/', label: 'Something' }],
  ['barcode', {}, expect.stringMatching(/^20\d{11}$/)],
  ['date', {}, day],
  ['date-range', {}, { from: day, to: day }],
  ['time', {}, clock],
  [
    'schedule',
    { settings: { opening: true } },
    expect.arrayContaining([{ weekday: 1, starts: '09:00', ends: '18:00' }]),
  ],
  [
    'schedule',
    {},
    expect.arrayContaining([{ weekday: number, starts: clock, ends: clock }]),
  ],
  [
    'person-or-company',
    { settings: { who: 'person' } },
    { name: word, role: 'Something' },
  ],
  ['person-or-company', { settings: { who: 'company' } }, { name: word }],
  ['person-or-company', { settings: { who: 'brand' } }, { name: 'Velmora' }],
  [
    'image',
    {},
    { url: '/demo/plan.svg', alt: 'Something', width: 960, height: 720 },
  ],
  [
    'file',
    {},
    { name: 'Something.pdf', url: '/demo/manual.pdf', type: 'application/pdf' },
  ],
  [
    'video',
    {},
    { url: '/demo/tour.mp4', title: 'Something', poster: '/demo/plan.svg' },
  ],
  ['audio', {}, { url: '/demo/sample.wav', title: 'Something' }],
  [
    'file',
    { settings: { models: true } },
    { name: 'bracket.stl', url: '/demo/bracket.stl' },
  ],
  [
    'certificate',
    {},
    [{ name: word, issuer: word, number: word, validUntil: day }],
  ],
  [
    'dimensions',
    {},
    { width: number, height: number, depth: number, unit: 'cm' },
  ],
  ['number-range', {}, { from: number, to: number }],
  [
    'composition',
    { options: ['Oak', 'Ash'] },
    [
      { name: 'Oak', share: number },
      { name: 'Ash', share: number },
    ],
  ],
  [
    'table',
    { name: 'nutrition' },
    expect.arrayContaining([
      expect.stringMatching(/^Energy \| \d+ kJ \/ \d+ kcal \| \d+$/),
    ]),
  ],
  [
    'table',
    {
      settings: {
        columns: [
          { label: 'Part', options: ['Sole'] },
          { label: 'Wear', type: 'number', unit: '%' },
        ],
      },
    },
    [expect.stringMatching(/^Sole \| \d+$/)],
  ],
];

describe(attributeValue, () => {
  it.each(SHAPES)(
    'says a %s in the shape its field reads',
    (type, more, shape) => {
      const attribute = {
        name: 'something',
        label: 'Something',
        type,
        ...more,
      };

      expect(attributeValue(new Chance('test'), attribute, about)).toEqual(
        shape,
      );
    },
  );

  it('says a year as somebody would write it', () => {
    const attribute = {
      name: 'made',
      label: 'Made',
      type: 'number',
      settings: { format: 'year' },
    };

    const year = attributeValue(new Chance('test'), attribute, about);

    expect(year).toBeGreaterThan(2000);
    expect(year).toBeLessThanOrEqual(now().getUTCFullYear());
  });

  it('gives a barcode the check digit scanners expect', () => {
    const attribute = { name: 'code', label: 'Barcode', type: 'barcode' };

    const code = String(attributeValue(new Chance('test'), attribute, about));

    // Every second digit counts three times, and the sum has to end in zero.
    const sum = [...code].reduce(
      (all, digit, at) => all + Number(digit) * (at % 2 ? 3 : 1),
      0,
    );
    expect(sum % 10).toBe(0);
  });

  it('asks a small part of the price every month', () => {
    const attribute = {
      name: 'fee',
      label: 'Service charge',
      type: 'price',
      settings: { per: ['month'] },
    };
    const flat = { ...about, price: { amount: 200_000, currency: 'EUR' } };

    const fee = attributeValue(new Chance('test'), attribute, flat) as {
      amount: number;
    };

    expect(fee.amount).toBeGreaterThanOrEqual(400);
    expect(fee.amount).toBeLessThanOrEqual(800);
  });

  it('makes a shoe of what shoes are made of', () => {
    const attribute = { name: 'upper', label: 'Upper', type: 'composition' };
    const material = expect.stringMatching(
      /^(Leather|Suede|Mesh|Recycled rubber)$/,
    );

    expect(
      attributeValue(new Chance('test'), attribute, {
        ...about,
        motif: 'shoe',
      }),
    ).toEqual([
      { name: material, share: number },
      { name: material, share: number },
    ]);
  });

  it.each([
    ['rooms', { min: 3 }],
    ['floor-area', { max: 120 }],
    ['heating', ['Gas']],
    ['extras', ['Lift']],
    ['balcony', true],
  ])(
    'leaves something and not everything for a filter by %s',
    (name, filter) => {
      const { listings } = makeWorld(homes, now());

      const left = listings.filter(({ attributes }) =>
        matchesFilters(attributes, { [name]: filter }),
      );

      expect(
        filtersOf(homes.catalog['apartment']).map((one) => one.name),
      ).toContain(name);
      expect(left.length).toBeGreaterThan(0);
      expect(left.length).toBeLessThan(listings.length);
    },
  );
});

const homes = mergeConfiguration({
  market: 'homes',
  catalog: {
    apartment: {
      label: 'Apartment',
      attributes: [
        { name: 'rooms', label: 'Rooms', type: 'number', filter: 'range' },
        {
          name: 'floor-area',
          label: 'Floor area',
          type: 'measurement',
          unit: 'm²',
          filter: 'range',
        },
        {
          name: 'heating',
          label: 'Heating',
          type: 'single-choice',
          options: ['Gas', 'Wood'],
          filter: 'list',
        },
        {
          name: 'extras',
          label: 'Extras',
          type: 'multiple-choice',
          options: ['Lift', 'Cellar', 'Garden'],
          filter: 'list',
        },
        {
          name: 'balcony',
          label: 'Balcony',
          type: 'yes-or-no',
          filter: 'yes-no',
        },
      ],
    },
  },
});
