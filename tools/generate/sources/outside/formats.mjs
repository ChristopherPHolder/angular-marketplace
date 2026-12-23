/**
 * How other systems write what we write differently. Each has TypeScript to read
 * and write it, and `sample`, which turns our value into theirs for the tests.
 */
const cents = (amount) => Math.round(amount * 100);
const iso = (moment) => new Date(moment).toISOString();

export const FORMATS = {
  // Money
  cents: {
    type: 'Cents',
    from: 'fromCents',
    to: 'toCents',
    code: `export interface Cents {
  readonly amount_cents: number;
  readonly currency_code: string;
}
export const fromCents = ({ amount_cents, currency_code }: Cents): Money => ({
  amount: amount_cents / 100,
  currency: currency_code,
});
export const toCents = ({ amount, currency }: Money): Cents => ({
  amount_cents: Math.round(amount * 100),
  currency_code: currency,
});`,
    sample: ({ amount, currency }) => ({
      amount_cents: cents(amount),
      currency_code: currency,
    }),
  },
  minor: {
    type: 'Minor',
    from: 'fromMinor',
    to: 'toMinor',
    code: `/** In the smallest unit, with the currency in small letters. */
export interface Minor {
  readonly value: number;
  readonly currency: string;
}
export const fromMinor = ({ value, currency }: Minor): Money => ({
  amount: value / 100,
  currency: currency.toUpperCase(),
});
export const toMinor = ({ amount, currency }: Money): Minor => ({
  value: Math.round(amount * 100),
  currency: currency.toLowerCase(),
});`,
    sample: ({ amount, currency }) => ({
      value: cents(amount),
      currency: currency.toLowerCase(),
    }),
  },
  decimal: {
    type: 'Decimal',
    from: 'fromDecimal',
    to: 'toDecimal',
    code: `/** As text, so nothing gets lost on the way: \`"129.50"\`. */
export interface Decimal {
  readonly amount: string;
  readonly currency: string;
}
export const fromDecimal = ({ amount, currency }: Decimal): Money => ({
  amount: Number(amount),
  currency,
});
export const toDecimal = ({ amount, currency }: Money): Decimal => ({
  amount: amount.toFixed(2),
  currency,
});`,
    sample: ({ amount, currency }) => ({ amount: amount.toFixed(2), currency }),
  },
  comma: {
    type: 'string',
    from: 'fromComma',
    to: 'toComma',
    code: `/** \`129,50 EUR\` */
export const fromComma = (text: string): Money => {
  const [amount, currency] = text.split(' ');
  return { amount: Number(amount.replace(',', '.')), currency };
};
export const toComma = ({ amount, currency }: Money): string =>
  \`\${amount.toFixed(2).replace('.', ',')} \${currency}\`;`,
    sample: ({ amount, currency }) =>
      `${amount.toFixed(2).replace('.', ',')} ${currency}`,
  },
  // Dates. Ours is always the time in UTC, as text
  iso: { type: 'string', sample: (moment) => moment },
  seconds: {
    type: 'number',
    from: 'fromSeconds',
    to: 'toSeconds',
    code: `/** Seconds since 1970. */
export const fromSeconds = (seconds: number): string => new Date(seconds * 1000).toISOString();
export const toSeconds = (moment: string): number => Math.floor(Date.parse(moment) / 1000);`,
    sample: (moment) => Date.parse(moment) / 1000,
  },
  millis: {
    type: 'number',
    from: 'fromMillis',
    to: 'toMillis',
    code: `/** Milliseconds since 1970. */
export const fromMillis = (milliseconds: number): string => new Date(milliseconds).toISOString();
export const toMillis = (moment: string): number => Date.parse(moment);`,
    sample: (moment) => Date.parse(moment),
  },
  day: {
    type: 'string',
    from: 'fromDay',
    to: 'toDay',
    code: `/** Only the day, such as \`2026-03-09\`. Nobody there knows the time. */
export const fromDay = (day: string): string => \`\${day}T00:00:00.000Z\`;
export const toDay = (moment: string): string => new Date(moment).toISOString().slice(0, 10);`,
    sample: (moment) => iso(moment).slice(0, 10),
  },
  dotted: {
    type: 'string',
    from: 'fromDotted',
    to: 'toDotted',
    code: `/** Only the day, such as \`09.03.2026\`. */
export const fromDotted = (day: string): string =>
  \`\${day.split('.').reverse().join('-')}T00:00:00.000Z\`;
export const toDotted = (moment: string): string =>
  new Date(moment).toISOString().slice(0, 10).split('-').reverse().join('.');`,
    sample: (moment) => iso(moment).slice(0, 10).split('-').reverse().join('.'),
  },
  // Yes and no
  yesNo: {
    type: "'Y' | 'N'",
    from: 'fromYesNo',
    to: 'toYesNo',
    code: `export const fromYesNo = (text: 'Y' | 'N'): boolean => text === 'Y';
export const toYesNo = (value: boolean): 'Y' | 'N' => (value ? 'Y' : 'N');`,
    sample: (value) => (value ? 'Y' : 'N'),
  },
  digits: {
    type: 'string',
    from: 'fromDigits',
    to: 'toDigits',
    code: `/** A cell only holds text. */
export const fromDigits = (text: string): number => Number(text);
export const toDigits = (value: number): string => String(value);`,
    sample: (value) => String(value),
  },
  // Texts
  localized: {
    type: 'Localized',
    from: 'fromLocalized',
    to: 'toLocalized',
    code: `/** By language: \`{ "en": "Buying a boat" }\`. We write English, and read what there is. */
export type Localized = Readonly<Record<string, string>>;
export const fromLocalized = (texts: Localized): string =>
  texts['en'] ?? Object.values(texts)[0] ?? '';
export const toLocalized = (text: string): Localized => ({ en: text });`,
    sample: (text) => ({ en: text }),
  },
  // Lists
  piped: {
    type: 'string',
    from: 'fromPiped',
    to: 'toPiped',
    code: `/** \`front|detail\` */
export const fromPiped = (text: string): readonly string[] => text.split('|').filter(Boolean);
export const toPiped = (all: readonly string[]): string => all.join('|');`,
    sample: (all) => all.join('|'),
  },
  // Pictures
  image: {
    type: 'Image',
    from: 'fromImage',
    to: 'toImage',
    code: `export interface Image {
  readonly url: string;
  readonly alt_text: string | null;
  readonly dimensions: readonly [width: number, height: number];
}
export const fromImage = ({ url, alt_text, dimensions: [width, height] }: Image): Picture => ({
  src: url,
  alt: alt_text ?? '',
  width,
  height,
});
export const toImage = ({ src, alt, width, height }: Picture): Image => ({
  url: src,
  alt_text: alt || null,
  dimensions: [width, height],
});`,
    sample: ({ src, alt, width, height }) => ({
      url: src,
      alt_text: alt,
      dimensions: [width, height],
    }),
  },
  address: {
    type: 'string',
    from: 'fromAddress',
    to: 'toAddress',
    code: `/** Only where it is. Every picture they send has the same size. */
export const fromAddress = (src: string): Picture => ({ src, alt: '', width: 960, height: 720 });
export const toAddress = ({ src }: Picture): string => src;`,
    sample: ({ src }) => src,
  },
  // What is said about a listing
  specs: {
    type: 'readonly Spec[]',
    from: 'fromSpecs',
    to: 'toSpecs',
    code: `/** Any value fits, because it is written down as JSON. */
export interface Spec {
  readonly key: string;
  readonly value: string;
}
export const fromSpecs = (specs: readonly Spec[]): AttributeValues =>
  Object.fromEntries(specs.map(({ key, value }) => [key, JSON.parse(value)]));
export const toSpecs = (values: AttributeValues): readonly Spec[] =>
  Object.entries(values).map(([key, value]) => ({ key, value: JSON.stringify(value) }));`,
    sample: (values) =>
      Object.entries(values).map(([key, value]) => ({
        key,
        value: JSON.stringify(value),
      })),
  },
  json: {
    type: 'string',
    from: 'fromJson',
    to: 'toJson',
    code: `/** One cell with everything in it. */
export const fromJson = (text: string): AttributeValues => JSON.parse(text);
export const toJson = (values: AttributeValues): string => JSON.stringify(values);`,
    sample: (values) => JSON.stringify(values),
  },
  // Places
  point: {
    type: 'Point',
    from: 'fromPoint',
    to: 'toPoint',
    code: `export interface Point {
  readonly lat: number;
  readonly lng: number;
}
export const fromPoint = ({ lat, lng }: Point): Coordinates => ({ latitude: lat, longitude: lng });
export const toPoint = ({ latitude, longitude }: Coordinates): Point => ({ lat: latitude, lng: longitude });`,
    sample: ({ latitude, longitude }) => ({ lat: latitude, lng: longitude }),
  },
  position: {
    type: 'Position',
    from: 'fromPosition',
    to: 'toPosition',
    code: `/** Longitude first, as in GeoJSON. */
export type Position = readonly [longitude: number, latitude: number];
export const fromPosition = ([longitude, latitude]: Position): Coordinates => ({ latitude, longitude });
export const toPosition = ({ latitude, longitude }: Coordinates): Position => [longitude, latitude];`,
    sample: ({ latitude, longitude }) => [longitude, latitude],
  },
  latLng: {
    type: 'string',
    from: 'fromLatLng',
    to: 'toLatLng',
    code: `/** \`44.12 -30.21\` */
export const fromLatLng = (text: string): Coordinates => {
  const [latitude, longitude] = text.split(' ').map(Number);
  return { latitude, longitude };
};
export const toLatLng = ({ latitude, longitude }: Coordinates): string => \`\${latitude} \${longitude}\`;`,
    sample: ({ latitude, longitude }) => `${latitude} ${longitude}`,
  },
  // Numbers in another unit
  fraction: {
    type: 'number',
    from: 'fromFraction',
    to: 'toFraction',
    code: `/** \`0.19\` for 19 percent. */
export const fromFraction = (share: number): number => Math.round(share * 10_000) / 100;
export const toFraction = (percentage: number): number => Math.round(percentage * 100) / 10_000;`,
    sample: (percentage) => percentage / 100,
  },
  grams: {
    type: 'number',
    from: 'fromGrams',
    to: 'toGrams',
    code: `export const fromGrams = (grams: number): number => grams / 1000;
export const toGrams = (kilograms: number): number => Math.round(kilograms * 1000);`,
    sample: (kilograms) => kilograms * 1000,
  },
  outOfTen: {
    type: 'number',
    from: 'fromTen',
    to: 'toTen',
    code: `/** Ten is the best there, five is here. */
export const fromTen = (score: number): number => score / 2;
export const toTen = (stars: number): number => Math.round(stars * 2);`,
    sample: (stars) => stars * 2,
  },
};

const USES = [
  ['Money', "import type { Money } from '@marketplace/toolkit/money';"],
  ['Picture', "import type { Picture } from '@marketplace/core/media/util';"],
  [
    'AttributeValues',
    "import type { AttributeValues } from '@marketplace/core/catalog/util';",
  ],
  [
    'Coordinates',
    "import type { Coordinates } from '@marketplace/toolkit/geometry';",
  ],
];

/** `formats.ts` of a connection, with only what that system needs. */
export function formatsFile({ source, what, names, ownIds }) {
  const code = [...names].sort().flatMap((name) => FORMATS[name].code ?? []);
  const text = code.join('\n\n');
  return `${USES.filter(([type]) => new RegExp(`\\b${type}\\b`).test(text))
    .map(([, line]) => line)
    .join('\n')}

${text}

${
  ownIds
    ? `/** Their \`812\` is \`${source}:812\` everywhere else. */
export const fromOwnId = (id: string): string => \`${source}:\${id}\`;
/** Theirs again. Without the name of the source it already is. */
export const toOwnId = (id: string): string => id.replace(/^${source}:/, '');`
    : ''
}

/** Reads their word for something. What ${what} invents later becomes \`otherwise\`. */
export function ourWord<Ours extends string>(
  theirs: Readonly<Record<Ours, string>>,
  word: string,
  otherwise: Ours,
): Ours {
  return (Object.keys(theirs) as Ours[]).find((ours) => theirs[ours] === word) ?? otherwise;
}
`;
}
