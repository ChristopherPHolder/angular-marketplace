/** How the files in this folder say what a kit is: its facts, and what its widgets show. */
import { slug } from '../../names.mjs';

/** What a type is called in short, and the field it stands for. */
const SHORT = {
  choice: 'single-choice',
  choices: 'multiple-choice',
  yes: 'yes-or-no',
  money: 'price',
};
/** A number of these is a measurement, which some markets also want to read in other units. */
const MEASURED = {
  measurement: [
    ...['mm', 'cm', 'm', 'km', 'in', 'm²', 'cm³', 'nm', 'kn', 'ct', 'MP', 'GB'],
    ...['W', 'kW', 'kWh', 'V', 'Ah', 'Ω', 'Nm', 'bar', 'dB', '°C', 'kcal'],
    ...['kg/m²', 'kWh/m²', 'W/mK', 'Mbit/s', 'kbit/s'],
  ],
  volume: ['l', 'ml'],
  weight: ['g', 'kg', 't'],
};
/** Types that have become a setting of another one. */
const MEANT = {
  'material-mix': { type: 'composition' },
  person: { type: 'person-or-company', settings: { who: 'person' } },
  company: { type: 'person-or-company', settings: { who: 'company' } },
  brand: { type: 'person-or-company', settings: { who: 'brand' } },

  coordinates: { type: 'place', settings: { exact: true } },
  'model-file': { type: 'file', settings: { models: true } },
  'opening-hours': { type: 'schedule', settings: { opening: true } },
  'age-range': { type: 'number-range', unit: 'years' },
  'energy-class': { type: 'grade', settings: { coloured: true } },
  tags: { type: 'multiple-choice', settings: { own: true } },
  'long-text': { type: 'text', settings: { format: 'long' } },
  'serial-number': { type: 'text', settings: { format: 'code' } },
  'price-range': { type: 'price', settings: { range: true } },
  'unit-price': { type: 'price', settings: { per: ['kg'] } },
  'recurring-price': { type: 'price', settings: { per: ['month'] } },
  percentage: { type: 'number', settings: { format: 'percent' } },
  year: { type: 'number', settings: { format: 'year' } },
  quantity: { type: 'number', settings: { format: 'count' } },
  weight: { type: 'measurement' },
  volume: { type: 'measurement' },
  distance: { type: 'measurement', settings: { away: true } },
};
const typeOf = (short, unit) =>
  (short === 'number' &&
    Object.keys(MEASURED).find((type) => MEASURED[type].includes(unit))) ||
  (SHORT[short] ?? short);
/** Written `4.2 x 1.8 x 1.5 m`. */
const readDimensions = (text) => {
  const [, width, height, depth, unit] =
    /^([\d.]+) x ([\d.]+)(?: x ([\d.]+))? (\w+)$/.exec(text);
  return {
    width: Number(width),
    height: Number(height),
    ...(depth && { depth: Number(depth) }),
    unit,
  };
};
/** `650 g`, or only the number when the attribute says the unit. */
const amountOf = (text) => {
  const [value, unit] = text.split(' ');
  return unit ? { value: Number(value), unit } : Number(value);
};
/** How an example is written, by the type of its field. */
const READ = {
  number: Number,
  quantity: Number,
  percentage: Number,
  year: Number,
  duration: Number,
  'yes-or-no': (text) => text === 'yes',
  'multiple-choice': (text) => list(text),
  tags: (text) => list(text),
  language: (text) => list(text),
  dimensions: readDimensions,
  measurement: amountOf,
  price: Number,
  weight: amountOf,
  volume: amountOf,
  distance: amountOf,
  'age-range': (text) => {
    const [from, to] = text.split('-').map(Number);
    return to ? { from, to } : { from };
  },
  'material-mix': (text) =>
    list(text).map((one) => {
      const [, name, share] = /^(.+) (\d+)$/.exec(one);
      return { name, share: Number(share) };
    }),
};
const list = (text) => text.split(',').map((one) => one.trim());
const FILTERS = {
  'single-choice': 'list',
  'multiple-choice': 'list',
  size: 'list',
  colour: 'list',
  number: 'range',
  price: 'range',
  percentage: 'range',
  measurement: 'range',
  year: 'range',
  duration: 'range',
  'yes-or-no': 'yes-no',
};

/**
 * One fact per line, with examples: `Mileage* | number km | 84000; 31500`.
 *
 * - `*` puts it on cards, where only the most important ones have room.
 * - `choice`, `choices` and `yes` are short for the fields with longer names.
 * - `money` is a price in the currency of the market.
 * - `number km` is a measurement, and `number people` just a number.
 * - A choice lists all it can be. The first one is the example.
 * - `choices` name what one listing may have after a `>`: `Lift; Garden > Lift, Garden; Garden`.
 */
export function readFacts(text) {
  return text
    .trim()
    .split('\n')
    .map((line) => {
      const [head, kind, told] = line.split('|').map((cell) => cell.trim());
      const [short, ...unit] = kind.split(' ');
      const type = typeOf(short, unit.join(' '));
      const label = head.replace('*', '');
      const [first, chosen] = told.split('>');
      const all = first.split(';').map((one) => one.trim());
      const isChoice = ['single-choice', 'multiple-choice', 'size'].includes(
        type,
      );
      const said = chosen
        ? chosen.split(';').map((one) => one.trim())
        : isChoice && type === 'multiple-choice'
          ? all.slice(0, 1)
          : all;
      const [example, ...others] = said.map(READ[type] ?? String);
      return {
        name: slug(label),
        label,
        ...(MEANT[type] ?? { type }),
        ...(unit.length && { unit: unit.join(' ') }),
        ...(isChoice && { options: all }),
        example,
        ...(others.length && { others }),
        ...(head.endsWith('*') && { onCard: true }),
        ...((FILTERS[type] ?? (short === 'number' && 'range')) && {
          filter: FILTERS[type] ?? 'range',
        }),
      };
    });
}

/**
 * A kit: what people in this trade ask about, and what each widget shows.
 *
 * @param facts see `readFacts()`
 * @param widgets `(fact) => ({ 'running-costs': calculator({ … }) })`. `fact('Mileage')`
 *   is what a family needs to show one: `{ attribute, example }`. `fact.start('Mileage', 'distance')`
 *   lets a calculator start with it. `fact.asks(widget, 'Mileage')` says that
 *   the widget works better once the seller has filled it in. `fact.all('Mileage')`
 *   is everything known about it, for `asks` of a family.
 */
export function kit(facts, widgets) {
  const all = readFacts(facts);
  const find = (label) => {
    const found = all.find((one) => one.label === label);
    if (!found) throw new Error(`There is no fact "${label}" in this kit`);
    return found;
  };
  const fact = (label) => {
    const { name, type, unit, options, example } = find(label);
    return { attribute: { name, label, type, unit, options }, example };
  };
  fact.start = (label, field) => {
    const { name, example } = find(label);
    return {
      field,
      value: `(numberIn(listing.attributes['${name}']) ?? ${field})`,
      with: `attributes: { '${name}': ${JSON.stringify(example)} }`,
    };
  };
  fact.asks = (widget, ...labels) =>
    Object.assign((at) => widget(at), {
      attributes: [...(widget.attributes ?? []), ...labels.map(find)],
    });
  fact.all = find;
  return { facts: all, widgets: widgets(fact) };
}

/** Everything a listing of this kind may say: the facts, and what only a widget shows. */
export function attributesOfKit({ facts, widgets }) {
  const names = new Map(facts.map((one) => [one.name, one]));
  for (const { attributes = [] } of Object.values(widgets))
    for (const one of attributes)
      if (!names.has(one.name)) names.set(one.name, one);
  return [...names.values()].map(asPrice);
}

/** Amounts are written as plain numbers here. Listings keep them with their currency. */
function asPrice(attribute) {
  if (attribute.type !== 'price') return attribute;
  const { example, others } = attribute;
  const priced = (amount) => ({ amount, currency: 'EUR' });
  return {
    ...attribute,
    example: priced(example),
    ...(others && { others: others.map(priced) }),
  };
}
