import type { AttributeDefinition } from '@marketplace/core/catalog/util';
import type { Money } from '@marketplace/toolkit/money';
import type { Chance } from './chance';
import type { Motif, Per } from './goods';
import {
  BRANDS,
  CITIES,
  City,
  personName,
  shopName,
  streetName,
} from './made-up-names';

/** What the other parts of a listing already say, so its details don't contradict them. */
export interface AboutListing {
  readonly price: Money;
  readonly city: City;
  readonly brand: string;
  readonly model: string;
  readonly motif: Motif;
  readonly per: Per;
  readonly today: Date;
}

/** By what a number is called: from, to, and the steps it comes in. */
const NUMBERS: readonly (readonly [RegExp, number, number, number?])[] = [
  [/bath/, 1, 3],
  [/room|bed/, 1, 6],
  [/floor(?!.*(area|size|space))|storey|level/, 0, 9],
  [/door/, 2, 5],
  [/seat|people|guest|person|capacity.*people/, 1, 9],
  [/owner|keeper/, 1, 4],
  [/mileage|odometer|kilomet|driven/, 1_000, 190_000, 500],
  [/power|horse|\bkw\b/, 40, 320, 5],
  [/engine|displacement|\bcc\b/, 900, 3_000, 100],
  [/page/, 90, 720],
  [/year|vintage/, 1996, 2025],
  [/land|plot|garden/, 120, 2_400, 20],
  [/area|size|space|m²/, 24, 240],
  [/hours?\b/, 20, 9_000, 10],
  [/battery/, 74, 100],
  [/storage|memory|\bgb\b/, 64, 1_024, 64],
  [/age/, 1, 12],
  [/resolution|megapixel/, 12, 61],
  [/experience/, 1, 25],
  [/edition|number of|pieces|quantity/, 1, 60],
];
const UNITS: Readonly<Record<string, readonly [number, number, number?]>> = {
  'm²': [24, 240],
  km: [1_000, 190_000, 500],
  cm: [20, 220],
  mm: [18, 60],
  m: [2, 18],
  kg: [1, 60],
  g: [50, 900, 10],
  l: [5, 480],
  ml: [30, 750, 10],
  kW: [40, 320, 5],
  W: [20, 1_800, 20],
  V: [12, 230],
  min: [15, 240, 15],
  h: [1, 40],
  '%': [5, 95],
  GB: [64, 1_024, 64],
  hp: [50, 420, 5],
  ha: [1, 60],
};
const COLORS = [
  'Black',
  'White',
  'Navy',
  'Forest green',
  'Sand',
  'Rust',
  'Silver',
];
const GRADES = ['New', 'Like new', 'Very good', 'Good', 'Acceptable'];
const TAGS = [
  'Checked',
  'Rare',
  'From one owner',
  'Ready today',
  'Handmade',
  'Vintage',
];
const SHORT = [
  'As described',
  'On request',
  'Complete',
  'With papers',
  'Original',
];
const LONG = [
  'Used with care and always kept dry.',
  'Small marks of use, all of them in the pictures.',
  'Checked last month. Everything works as it should.',
];

type Maker = (
  chance: Chance,
  attribute: AttributeDefinition,
  about: AboutListing,
) => unknown;

const isoDate = (from: Date, days: number) =>
  new Date(from.getTime() + days * 86_400_000).toISOString().slice(0, 10);
const optionsOf = (
  { options }: AttributeDefinition,
  otherwise: readonly string[],
) => (options?.length ? options : otherwise);
const amount = ({ price }: AboutListing, share = 1): Money => ({
  amount: Math.max(1, Math.round(price.amount * share)),
  currency: price.currency,
});

function numberFor(
  chance: Chance,
  { name, label, unit = '' }: AttributeDefinition,
): number {
  const text = `${name} ${label}`.toLowerCase();
  const [, from, to, step = 1] = NUMBERS.find(([words]) =>
    words.test(text),
  ) ?? [undefined, ...(UNITS[unit] ?? [1, 40])];
  return Math.round(chance.between(from, to) / step) * step;
}
const measured: Maker = (chance, attribute) => ({
  value: numberFor(chance, attribute),
  ...(attribute.unit && { unit: attribute.unit }),
});
const barcode: Maker = (chance) => {
  const digits = `20${chance.between(1_000_000_000, 9_999_999_999)}`;
  const sum = [...digits].reduce(
    (all, digit, at) => all + Number(digit) * (at % 2 ? 3 : 1),
    0,
  );
  return `${digits}${(10 - (sum % 10)) % 10}`;
};
const FABRICS = ['Cotton', 'Linen', 'Wool', 'Recycled polyester'];
const MATERIALS: Partial<Record<Motif, readonly string[]>> = {
  shoe: ['Leather', 'Suede', 'Mesh', 'Recycled rubber'],
  bag: ['Leather', 'Canvas', 'Nylon'],
  chair: ['Oak', 'Steel', 'Wool', 'Beech'],
  house: ['Brick', 'Timber', 'Concrete', 'Glass'],
  ring: ['Gold', 'Silver', 'Platinum'],
  watch: ['Steel', 'Leather', 'Titanium'],
  bicycle: ['Steel', 'Aluminium', 'Carbon'],
};
/** What comes on top of a price, unless it is about the price itself, such as a rent. */
const monthlyShare: (...about: Parameters<Maker>) => number = (
  chance,
  { name, label },
  { per },
) => {
  if (/rent|miete|salary|gehalt|subscription/i.test(`${name} ${label}`))
    return 1;
  return per === 'once'
    ? chance.between(2, 4) / 1_000
    : chance.between(10, 20) / 100;
};
const OPEN_ON = [1, 2, 3, 4, 5];

/** One for each library in `fields/`, in the shape it reads. Any other shape shows nothing. */
const MAKERS: Readonly<Record<string, Maker>> = {
  text: (chance) => chance.pick(SHORT),
  'long-text': (chance) => chance.pick(LONG),
  number: (chance, attribute) => numberFor(chance, attribute),
  quantity: (chance) => chance.between(1, 20),
  percentage: (chance) => chance.between(2, 95),
  year: (chance, _, { today }) =>
    today.getUTCFullYear() - chance.between(0, 24),
  measurement: measured,
  weight: (chance, { unit = 'kg' }) => ({ value: chance.between(1, 60), unit }),
  volume: (chance, { unit = 'l' }) => ({ value: chance.between(2, 480), unit }),
  distance: (chance, { unit = 'km' }) => ({
    value: chance.between(1, 40),
    unit,
  }),
  price: (_, attribute, about) => amount(about),
  'price-range': (_, attribute, about) => ({
    ...amount(about, 0.9),
    to: amount(about, 1.2).amount,
  }),
  'unit-price': (_, { unit = 'piece' }, about) => ({
    ...amount(about),
    per: unit,
  }),
  'recurring-price': (chance, attribute, about) => ({
    ...amount(about, monthlyShare(chance, attribute, about)),
    every: 'month',
  }),
  rating: (chance) => ({
    value: chance.between(32, 50) / 10,
    count: chance.between(3, 240),
  }),
  'yes-or-no': (chance) => chance.happens(0.6),
  'single-choice': (chance, attribute) =>
    chance.pick(optionsOf(attribute, SHORT)),
  'multiple-choice': (chance, attribute) =>
    chance.some(optionsOf(attribute, TAGS), chance.between(1, 4)),
  tags: (chance, attribute) =>
    chance.some(optionsOf(attribute, TAGS), chance.between(1, 3)),
  colour: (chance, attribute) => chance.pick(optionsOf(attribute, COLORS)),
  size: (chance, attribute) =>
    chance.pick(optionsOf(attribute, ['XS', 'S', 'M', 'L', 'XL'])),
  grade: (chance, attribute) => chance.pick(optionsOf(attribute, GRADES)),
  'energy-class': (chance, attribute) =>
    chance.pick(optionsOf(attribute, ['A', 'B', 'C', 'D', 'E'])),
  brand: (_, attribute, { brand }) => ({ name: brand }),
  company: (chance) => ({ name: shopName(chance.between(1, 20)) }),
  person: (chance, { label }) => ({
    name: personName(chance.between(4, 80)),
    role: label,
  }),
  country: (_, attribute, { city }) => city.country,
  language: (chance) =>
    chance.some(['en', 'de', 'es', 'it'], chance.between(1, 2)),
  place: (_, attribute, { city }) => ({
    name: city.name,
    country: city.country,
  }),
  address: (chance, _, { city }) => ({
    street: streetName(chance.between(1, 90)),
    postcode: city.postalCode,
    town: city.name,
    country: city.country,
  }),
  coordinates: (_, attribute, { city }) => city.coordinates,
  'phone-number': (chance) => `+447700900${chance.between(100, 999)}`,
  'email-address': (chance) => `hello${chance.between(1, 80)}@mail.invalid`,
  link: (_, { label }) => ({ url: 'https://more.invalid/', label }),
  'serial-number': (chance) =>
    `${chance.pick(['KX', 'VR', 'TM'])}-${chance.between(100_000, 999_999)}`,
  barcode,
  date: (chance, _, { today }) => isoDate(today, chance.between(5, 90)),
  'date-range': (chance, _, { today }) => {
    const start = chance.between(3, 40);
    return {
      from: isoDate(today, start),
      to: isoDate(today, start + chance.between(2, 14)),
    };
  },
  time: (chance) =>
    `${chance.between(10, 20)}:${chance.pick(['00', '15', '30'])}`,
  duration: (chance, { unit = 'min' }) =>
    unit === 'min' ? chance.between(2, 24) * 15 : chance.between(1, 12),
  'opening-hours': () =>
    OPEN_ON.map((weekday) => ({ weekday, opens: '09:00', closes: '18:00' })),
  schedule: (chance) =>
    chance
      .some(OPEN_ON, 2)
      .map((weekday) => ({ weekday, starts: '18:00', ends: '19:30' })),
  // The same few files for everything: a demo has no others.
  image: (_, { label }) => ({
    url: '/demo/plan.svg',
    alt: label,
    width: 960,
    height: 720,
  }),
  file: (_, { label }) => ({
    name: `${label}.pdf`,
    url: '/demo/manual.pdf',
    type: 'application/pdf',
  }),
  video: (_, { label }) => ({
    url: '/demo/tour.mp4',
    title: label,
    poster: '/demo/plan.svg',
  }),
  audio: (_, { label }) => ({ url: '/demo/sample.wav', title: label }),
  'model-file': () => ({ name: 'bracket.stl', url: '/demo/bracket.stl' }),
  certificate: (chance, attribute, { today }) =>
    chance
      .some(
        optionsOf(attribute, [
          'Checked by hand',
          'Safe for children',
          'Fair work',
        ]),
        1,
      )
      .map((name) => ({
        name,
        issuer: 'Tarnwick Institute',
        number: `TI-${chance.between(1_000, 9_999)}`,
        validUntil: isoDate(today, chance.between(200, 900)),
      })),
  dimensions: (chance, { unit = 'cm' }) => ({
    width: chance.between(20, 240),
    height: chance.between(20, 120),
    depth: chance.between(10, 110),
    unit,
  }),
  'age-range': (chance) => {
    const from = chance.between(0, 10);
    return { from, to: from + chance.between(2, 8) };
  },
  'material-mix': (chance, attribute, { motif }) => {
    const [main, other] = chance.some(
      optionsOf(attribute, MATERIALS[motif] ?? FABRICS),
      2,
    );
    if (!other) return [{ name: main, share: 100 }];
    const most = chance.between(11, 19) * 5;
    return [
      { name: main, share: most },
      { name: other, share: 100 - most },
    ];
  },
  'nutrition-table': (chance) => {
    const [fat, carbohydrates, protein] = [
      chance.between(1, 30),
      chance.between(5, 60),
      chance.between(1, 25),
    ];
    return {
      per: '100 g',
      energy: 9 * fat + 4 * (carbohydrates + protein),
      fat,
      saturates: Math.round(fat / 3),
      carbohydrates,
      sugars: Math.round(carbohydrates / 4),
      fibre: chance.between(1, 9),
      protein,
      salt: chance.between(1, 20) / 10,
    };
  },
};

/** Something that fits this attribute, or nothing when nobody knows how to say it. */
export function attributeValue(
  chance: Chance,
  attribute: AttributeDefinition,
  about: AboutListing,
): unknown {
  return MAKERS[attribute.type]?.(chance, attribute, about);
}
