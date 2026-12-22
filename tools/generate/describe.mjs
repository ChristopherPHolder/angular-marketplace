/** What `entities.mjs` and `company/entities.mjs` describe things with. What a field can have is explained there. */
const field = (kind) => (name, label, more) => ({ name, label, kind, ...more });
export const text = field('text');
export const long = field('long-text');
export const number = field('number');
export const percentage = field('percentage');
export const rating = field('rating');
export const money = field('money');
export const date = field('date');
export const flag = field('flag');
export const list = field('list');
export const picture = field('picture');
export const pictures = field('pictures');
export const attributes = field('attributes');
export const coordinates = field('coordinates');
/**
 * Something with a type and a reader of its own, written by hand in a library:
 * `{ type: 'HallPlan', from: '@marketplace/toolkit/hall-plan', read: 'readHallPlan', sample }`.
 */
export const format = field('format');
const options = (all) =>
  Object.entries(all).map(([value, one]) => {
    const [label, tone = 'neutral'] = [one].flat();
    return { value, label, tone };
  });
export const choice = (name, label, all, more) => ({
  name,
  label,
  kind: 'choice',
  options: options(all),
  ...more,
});
/** `buyerId` also brings `buyerName`, which whoever answers fills in. */
export const reference = (name, label, entity, more) => ({
  name,
  label,
  kind: 'reference',
  entity,
  nameField: name.replace(/Id$/, 'Name'),
  ...more,
});
export const object = (name, label, type, fields, more) => ({
  name,
  label,
  kind: 'object',
  type,
  fields,
  ...more,
});
/**
 * Something with a type and a reader of its own in another library, such as the blocks of
 * an article: `{ type, from, read, sample, words?, many? }`. `sample` is code for tests.
 */
export const shape = (name, label, about, more) => ({
  name,
  label,
  kind: 'shape',
  ...about,
  ...more,
});
export const items = (name, label, type, fields, more) => ({
  name,
  label,
  kind: 'items',
  type,
  fields,
  ...more,
});
/** [value, label, tone, what may come next]. `open` marks where there is still something to do. */
export const status = (...all) =>
  all.map(([value, label, tone, next = '', open = next !== '']) => ({
    value,
    label,
    tone,
    next: next.split(' ').filter(Boolean),
    open,
  }));

export const optional = { optional: true };
export const system = { system: true };
export const past = (days) => ({ days: [-days, 0] });
export const future = (days) => ({ days: [1, days] });

export const CITIES = [
  'Eastmere',
  'Northfield',
  'Lindenau',
  'Port Alder',
  'Westbrook',
  'Rivermouth',
  'Hollowdale',
  'Saint Orla',
];
export const COUNTRIES = ['AT', 'DE', 'ES', 'CH', 'IT'];
export const MADE_UP_MAIL = [
  'ada@mail.invalid',
  'milo@mail.invalid',
  'noor@mail.invalid',
];
