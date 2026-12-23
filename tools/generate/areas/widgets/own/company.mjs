/** What widgets of the company work out from a list, for the families that draw numbers. */
import { entityOf } from '../../about.mjs';
import { quote } from '../../options.mjs';
import { namesOf, several } from '../../families/about.mjs';
import { collection } from '../../families/collection.mjs';

/** The list to count from, and what to fill it with in a test. */
function listFeed(at, name, { rows, items, empty, members, rowDoc }) {
  const { plural } = namesOf(entityOf(name));
  const inTest = `${plural}InTest`;
  const base = several(at, name, {
    request: '{ pageSize: 100 }',
    empty,
    seed: `{ ${plural}: ${inTest} }`,
    fixtures: `const ${inTest} = ${items};`,
  });
  base.resources[0].isEmpty = `!${rows}().length`;
  return { base: { ...base, inputs: [] }, members, rowDoc };
}

const listed = (plural) =>
  `this.${plural}.hasValue() ? (this.${plural}.value()?.items ?? []) : []`;

/**
 * How many there are of each kind, for `chart()` and `ranking()`.
 *
 * @param say.by the field that tells them apart
 * @param say.groups `[value, label, how many in a test]`, all counts different
 * @param say.sum instead of counting: a money field to add up
 */
export function tally({ entity, by, groups, sum, ...say }) {
  const { propertyName, plural } = namesOf(entityOf(entity));
  const inTest = groups.flatMap(([value, , count]) =>
    Array(count).fill(quote(value)),
  );
  const amount = sum ? `, ${sum}: { amount: 100, currency: 'EUR' }` : '';
  const added = sum
    ? `items.filter((one) => one.${by} === value).reduce((all, one) => all + one.${sum}.amount, 0)`
    : `items.filter((one) => one.${by} === value).length`;
  return {
    ...say,
    ...(sum && { unit: 'money' }),
    rows: groups.map(
      ([, label, count]) => `${label} | ${sum ? count * 100 : count}`,
    ),
    feed: (at) =>
      listFeed(at, entity, {
        rows: 'rows',
        items: `([${inTest.join(', ')}] as const).map((${by}, index) =>
  ${propertyName}Mother.build({ id: \`demo:\${index + 1}\`, ${by}${amount} }),
)`,
        empty: say.empty,
        rowDoc: 'A kind, and how much there is of it.',
        members: `  protected readonly rows = computed(() => {
    const items = ${listed(plural)};
    const groups = [
      ${groups.map(([value, label]) => `[${quote(value)}, ${quote(label)}]`).join(',\n      ')},
    ] as const;
    return groups
      .map(([value, label]) => ({ label, value: ${added} }))
      .filter((row) => row.value > 0);
  });`,
      }),
  };
}

/**
 * One row for each thing, with one of its numbers, for `ranking()` and `chart()`.
 *
 * @param say.name, say.number the fields, @param say.examples `[name, number]`
 */
export function each({ entity, name, number, examples, ...say }) {
  const { propertyName, plural } = namesOf(entityOf(entity));
  const { optional } =
    entityOf(entity).fields.find((one) => one.name === number) ?? {};
  return {
    ...say,
    rows: examples.map(([label, value]) => `${label} | ${value}`),
    feed: (at) =>
      listFeed(at, entity, {
        rows: 'rows',
        items: `[
  ${examples.map(([label, value], index) => `${propertyName}Mother.build({ id: 'demo:${index + 1}', ${name}: ${quote(label)}, ${number}: ${value} })`).join(',\n  ')},
]`,
        empty: say.empty,
        rowDoc: 'One of them, and its number.',
        members: `  protected readonly rows = computed(() =>
    (${listed(plural)}).map((one) => ({ label: one.${name}, value: one.${number}${optional ? ' ?? 0' : ''} })),
  );`,
      }),
  };
}

/** A collection of those where each field has the value said, in a test too. */
export function only(changes, say) {
  const code = Object.entries(changes)
    .map(([field, value]) => `${field}: ${quote(value)}`)
    .join(', ');
  return collection({ ...say, filters: code, with: code });
}
