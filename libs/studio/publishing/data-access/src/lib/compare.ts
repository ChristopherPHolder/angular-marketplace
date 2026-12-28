import {
  ListingType,
  OwnedKind,
  MarketConfiguration,
  NavigationItem,
  PageConfiguration,
  placementsIn,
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
    case 'rules':
      return differentNames([before.rules ?? {}, after.rules ?? {}]).flatMap(
        (domain) =>
          namedValues(
            [before.rules?.[domain] ?? {}, after.rules?.[domain] ?? {}],
            (rule) => `${labelOf(domain)}: ${toWords(rule)}`,
          ),
      );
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
    case 'selling':
    case 'search':
    case 'legal':
    case 'addresses':
    case 'audiences':
    case 'tests':
    case 'identity':
    case 'rendering':
      return namedValues(
        [everyValue(before[section]), everyValue(after[section])],
        (name) => name,
      );
    case 'loyalty':
      return namedValues([pointRules(before), pointRules(after)], toWords);
  }
}

/**
 * Every value of nested settings under the way to it, such as `Fees: Shoes:
 * Percent`. Things in a list are called by their own names, not by their place.
 */
function everyValue(value: unknown, way: readonly string[] = []): Named {
  if (Array.isArray(value) && value.some(isObject))
    return combine(
      value.map((one, index) => everyValue(one, [...way, callOf(one, index)])),
    );
  if (isObject(value))
    return combine(
      Object.entries(value).map(([name, one]) =>
        NAMES.includes(name) ? {} : everyValue(one, [...way, toWords(name)]),
      ),
    );
  if (value === undefined) return {};
  const said = Array.isArray(value) ? value.join(', ') : String(value);
  return { [way.join(': ')]: said };
}

/** What people call something. It stands in the way to its values already. */
const NAMES: readonly string[] = ['name', 'label', 'title'];
const callOf = (one: unknown, index: number) => {
  const { label, title, name, words, host, from } = isObject(one) ? one : {};
  return String(label ?? title ?? name ?? words ?? host ?? from ?? index + 1);
};

const combine = (all: readonly Named[]): Named => Object.assign({}, ...all);

const isObject = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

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

/** By name, so a new reward is one line and not a different list. */
const pointRules = ({ loyalty = {} }: MarketConfiguration): Named => ({
  'points per unit': loyalty.pointsPerUnit,
  'valid months': loyalty.validMonths,
  ...Object.fromEntries(
    (loyalty.levels ?? []).map(({ name, from, perks }) => [
      name,
      [from, ...perks].join(', '),
    ]),
  ),
  ...Object.fromEntries(
    (loyalty.rewards ?? []).map(({ name, points }) => [name, points]),
  ),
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
  ...new Set(placementsIn(page?.slots ?? {}).map(({ widget }) => widget)),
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
