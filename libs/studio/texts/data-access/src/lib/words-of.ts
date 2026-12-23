import {
  MarketConfiguration,
  Options,
  Slots,
  placementsIn,
  sectionsIn,
} from '@marketplace/core/configuration/util';

/** Options of widgets that people read. The others are numbers, names and addresses. */
const READ_BY_PEOPLE = [
  ...['title', 'text', 'label', 'heading', 'placeholder'],
  ...['topic', 'masthead', 'question', 'answer'],
];

/** What a market wrote itself: its menu, its fields, and what its widgets say. */
export function wordsOf({
  navigation,
  catalog,
  pages,
}: MarketConfiguration): readonly string[] {
  const kinds = Object.values(catalog);
  const found = [
    ...navigation.map(({ label }) => label),
    ...kinds.map(({ label }) => label),
    ...kinds.flatMap(({ attributes }) =>
      attributes.flatMap(({ label, group = '', options = [] }) => [
        label,
        group,
        ...options,
      ]),
    ),
    ...[...Object.values(pages), ...kinds].flatMap(({ slots }) =>
      wordsIn(slots),
    ),
  ];
  return [...new Set(found)].filter((text) => /\p{L}{2}/u.test(text));
}

const wordsIn = (slots: Slots = {}): readonly string[] => [
  ...sectionsIn(slots).map(({ label = '' }) => label),
  ...placementsIn(slots).flatMap(({ label = '', options = {} }) => [
    label,
    ...readable(options),
  ]),
];

const readable = (options: Options): readonly string[] =>
  READ_BY_PEOPLE.flatMap((name) => {
    const value = options[name];
    return typeof value === 'string' ? value : [];
  });
