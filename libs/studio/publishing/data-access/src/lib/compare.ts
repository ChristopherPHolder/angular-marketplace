import {
  ListingType,
  OwnedKind,
  MarketConfiguration,
  NavigationItem,
  PageConfiguration,
} from '@marketplace/core/configuration/util';
import { toWords } from '@marketplace/core/layout/util';
import { SectionName } from '@marketplace/studio/markets/data-access';
import { ChangeLine } from './change-line';

/** Gives the names in a configuration back as the words people read. */
export type LabelOf = (name: string) => string;

type Both<Value> = readonly [before: Value, after: Value];
type Named<Value = unknown> = Readonly<Record<string, Value>>;

/** What people would notice, section by section, in words. */
export function compare(
  section: SectionName,
  before: MarketConfiguration,
  after: MarketConfiguration,
  labelOf: LabelOf,
): readonly ChangeLine[] {
  switch (section) {
    case 'name':
    case 'language':
    case 'currency':
      return [{ what: '', before: before[section], after: after[section] }];
    case 'frame':
      return [
        {
          what: '',
          before: toWords(before.frame),
          after: toWords(after.frame),
        },
      ];
    case 'texts':
      return namedValues([before.texts, after.texts], (text) => text);
    case 'translations':
      return differentNames([
        before.translations ?? {},
        after.translations ?? {},
      ]).flatMap((language) =>
        namedValues(
          [
            before.translations?.[language] ?? {},
            after.translations?.[language] ?? {},
          ],
          (text) => text,
        ),
      );
    case 'modules':
      return names([before.modules, after.modules], labelOf);
    case 'navigation':
      return menu([before.navigation, after.navigation]);
    case 'notifications':
      return namedValues([byTopic(before), byTopic(after)], labelOf, toWords);
    case 'pages':
      return differentNames([before.pages, after.pages]).flatMap((name) =>
        page(labelOf(name), [before.pages[name], after.pages[name]], labelOf),
      );
    case 'catalog':
      return differentNames([before.catalog, after.catalog]).flatMap((name) =>
        kind(name, [before.catalog[name], after.catalog[name]]),
      );
    case 'things':
      return things([before, after]);
    case 'interactions':
      return namedValues(
        [before.interactions, after.interactions],
        labelOf,
        toWords,
      );
    case 'theme':
    case 'frameOptions':
    case 'experiments':
      return namedValues([before[section], after[section]], toWords);
    case 'consent':
      return namedValues([asked(before), asked(after)], toWords);
  }
}

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);

const differentNames = ([before, after]: Both<Named>) =>
  [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(
    (name) => !isSame(before[name], after[name]),
  );

function namedValues(
  values: Both<Named>,
  labelOf: LabelOf,
  say: (value: string) => string = (value) => value,
): readonly ChangeLine[] {
  const [before, after] = values.map(
    (all) => (name: string) =>
      all[name] === undefined ? undefined : say(asText(all[name])),
  );
  return differentNames(values).map((name) => ({
    what: labelOf(name),
    before: before(name),
    after: after(name),
  }));
}

const asText = (value: unknown) =>
  typeof value === 'string' ? value : JSON.stringify(value);

const names = (
  [before, after]: Both<readonly string[]>,
  labelOf: LabelOf,
): readonly ChangeLine[] => [
  ...after
    .filter((name) => !before.includes(name))
    .map((name) => ({ what: '', after: labelOf(name) })),
  ...before
    .filter((name) => !after.includes(name))
    .map((name) => ({ what: '', before: labelOf(name) })),
];

function menu([before, after]: Both<
  readonly NavigationItem[]
>): readonly ChangeLine[] {
  const labels = ([before, after] as const).map((items) =>
    items.map(({ label }) => label),
  );
  const changed = names([labels[0], labels[1]], (label) => label);
  if (changed.length) return changed;
  return isSame(labels[0], labels[1])
    ? [{ what: 'Where a line leads, or its icon' }]
    : [
        {
          what: 'Order',
          before: labels[0].join(', '),
          after: labels[1].join(', '),
        },
      ];
}

const asked = ({ consent = {} }: MarketConfiguration): Named => ({
  ...consent,
  purposes: consent.purposes?.map(toWords).join(', '),
});

const byTopic = ({ notifications }: MarketConfiguration): Named =>
  Object.fromEntries(notifications.map(({ topic, show }) => [topic, show]));

function page(
  what: string,
  [before, after]: readonly [PageConfiguration?, PageConfiguration?],
  labelOf: LabelOf,
): readonly ChangeLine[] {
  const lines = names([widgetsOn(before), widgetsOn(after)], labelOf);
  const template =
    before?.template === after?.template
      ? []
      : [
          {
            what: 'Template',
            before: before && toWords(before.template),
            after: after && toWords(after.template),
          },
        ];
  const found = [...template, ...lines].map((line) => ({
    ...line,
    what: [what, line.what].filter(Boolean).join(': '),
  }));
  return found.length ? found : [{ what }];
}

const widgetsOn = (page?: PageConfiguration): readonly string[] => [
  ...new Set(
    Object.values(page?.slots ?? {})
      .flat()
      .flatMap(({ widgets }) => widgets.map(({ widget }) => widget)),
  ),
];

/** The kinds of listing something goes with matter as much as its questions. */
function things([
  before,
  after,
]: Both<MarketConfiguration>): readonly ChangeLine[] {
  const [owned, others] = [before.things ?? {}, after.things ?? {}];
  const namesOf = ({ catalog }: MarketConfiguration, thing?: OwnedKind) =>
    thing?.goesWith?.map((name) => catalog[name]?.label ?? name).join(', ') ||
    (thing?.goesWith ? 'Nothing' : 'Everything');
  return differentNames([owned, others]).flatMap((name) => {
    const [thing, other] = [owned[name], others[name]];
    if (!thing || !other || isSame(thing.goesWith, other.goesWith))
      return kind(name, [thing, other]);
    const goesWith = {
      what: `${other.label}: What it goes with`,
      before: namesOf(before, thing),
      after: namesOf(after, other),
    };
    const isAll = isSame(
      { ...thing, goesWith: undefined },
      { ...other, goesWith: undefined },
    );
    return isAll ? [goesWith] : [...kind(name, [thing, other]), goesWith];
  });
}

function kind(
  name: string,
  [before, after]: readonly [ListingType?, ListingType?],
): readonly ChangeLine[] {
  if (!before) return [{ what: '', after: after?.label ?? name }];
  if (!after) return [{ what: '', before: before.label }];
  const fields = [before, after].map(({ attributes }) =>
    Object.fromEntries(attributes.map((one) => [one.name, one])),
  );
  const lines = differentNames([fields[0], fields[1]]).map((field) => ({
    what: after.label,
    before: fields[0][field]?.label,
    after: fields[1][field]?.label,
  }));
  return lines.length ? lines : [{ what: after.label }];
}
