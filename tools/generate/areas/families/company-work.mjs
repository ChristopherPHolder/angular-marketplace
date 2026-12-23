/**
 * What people who work for a company see at a glance: lists of what waits, totals
 * by group, how far something is, and the time until something starts.
 *
 * Which field is meant is looked up in the description of the entity, from the
 * names given here, so a description can grow without these breaking.
 */
import { entityOf } from '../about.mjs';
import { plain } from '../code.mjs';
import { detailPathFor, domainOf } from '../domain.mjs';
import { number, quote, text } from '../options.mjs';
import { namesOf, several } from './about.mjs';
import { collection } from './collection.mjs';
import { breakdownPreset, listPreset } from './presets.mjs';
import { MUTED, dress, family } from './dress.mjs';
import {
  timeBoxes,
  TIME_BOXES,
  timeLeftMembers,
  timeLeftParts,
} from './time-left.mjs';

/** The first of the named fields the entity has, or else the first of one of the kinds. */
function fieldOf(entity, names = [], kinds = []) {
  return (
    names
      .map((name) => entity.fields.find((one) => one.name === name))
      .find(Boolean) ?? entity.fields.find((one) => kinds.includes(one.kind))
  );
}

/** The first of the named statuses the entity has, or else its first one. */
const statusOf = (entity, names = []) =>
  names.find((name) => entity.statuses?.some(({ value }) => value === name)) ??
  entity.statuses?.[0]?.value;

/** The field that says whose it is, when there is one. */
const ownerOf = (entity, names) =>
  names
    .map((name) => entity.fields.find((one) => one.name === name))
    .find(Boolean);

const SESSION = '  private readonly session = inject(Session);';

/** Narrows to what belongs to whoever is signed in. */
function mineOf(entity, names) {
  const owner = names && ownerOf(entity, names);
  return (
    owner && {
      filter: `${owner.name}: this.session.user()?.id ?? ''`,
      seed: `${owner.name}: 'demo:1'`,
    }
  );
}

const withSession = (make, mine) =>
  mine ? { ...make, injects: `${make.injects}\n${SESSION}` } : make;

/**
 * Some of them, in the order that matters.
 *
 * @param say.status the status they are in, the first of these the entity has
 * @param say.mine fields that name the one signed in
 * @param say.by fields to order by, the first of them the entity has. `-` turns it around.
 */
export const worklist = (say) =>
  Object.assign((at) => worklistOf(at, say), {
    preset: (at) => {
      const { status, by, mine, ...others } = say;
      const entity = entityOf(say.entity);
      return listPreset(at, {
        ...others,
        sort: orderOf(entity, by),
        ...(status && { filters: `status: '${statusOf(entity, status)}'` }),
        mine: mine && ownerOf(entity, mine)?.name,
      });
    },
  });

/** The first of the named orders the entity can have, or else its usual one. */
const orderOf = (entity, names = []) =>
  names.find((name) =>
    entity.fields.some((one) => one.name === name.replace('-', '')),
  ) ?? entity.sort;

function worklistOf(at, say) {
  const entity = entityOf(say.entity);
  const status = say.status && statusOf(entity, say.status);
  const mine = mineOf(entity, say.mine);
  const sort = orderOf(entity, say.by);
  const title = entity.title ?? 'title';
  const [, firstOfPattern] = /^\{(\w+)\}/.exec(title) ?? [];
  // A test can't say which come first when they are ordered by words.
  const sortedBy = sort?.replace('-', '');
  const isOrderKnown = [
    'date',
    'number',
    'money',
    'percentage',
    'rating',
  ].includes(entity.fields.find((one) => one.name === sortedBy)?.kind);
  const make = collection({
    ...say,
    ...(!isOrderKnown && { tests: [] }),
    sort,
    filters:
      [status && `status: '${status}'`, mine?.filter]
        .filter(Boolean)
        .join(', ') || undefined,
    with:
      [status && `status: '${status}'`, say.with, mine?.seed]
        .filter(Boolean)
        .join(', ') || undefined,
    // A title put together from several fields can't be asked for by one name.
    ...(firstOfPattern && {
      proof: `${entity.variable}Mother.list(1)[0].${firstOfPattern}, { exact: false }`,
      tests: [],
    }),
  })(at);
  return withSession(make, mine);
}

const itemsOf = (plural) =>
  `(this.${plural}.hasValue() ? (this.${plural}.value()?.items ?? []) : [])`;

const amountOf = (field) =>
  !field
    ? '1'
    : field.kind === 'money'
      ? `(one.${field.name}?.amount ?? 0)`
      : `(one.${field.name} ?? 0)`;

const formatOf = (field) =>
  field?.kind === 'money'
    ? "{ style: 'currency' as const, currency: this.currency(), maximumFractionDigits: 0 }"
    : '{ maximumFractionDigits: 1 }';

/** The field that makes the groups, with its options when it is a choice or the status. */
function groupedBy(entity, names) {
  const named = names
    .map((name) =>
      name === 'status' && entity.statuses
        ? { name, options: entity.statuses }
        : entity.fields.find((one) => one.name === name),
    )
    .find(Boolean);
  return (
    named ??
    (entity.statuses
      ? { name: 'status', options: entity.statuses }
      : fieldOf(entity, [], ['choice', 'text']))
  );
}

/** What stands in a field for people to read: the name of what it refers to. */
const readable = (field) =>
  field.kind === 'reference' ? (field.nameField ?? field.name) : field.name;

/** What the groups are called: the words of a choice or a status, or what stands there. */
function groupsOf(at, entity, names) {
  const field = groupedBy(entity, names);
  if (field.options) {
    const constant = `${at.name.replace(/([a-z\d])([A-Z])/g, '$1_$2').toUpperCase()}_GROUPS`;
    return {
      key: `one.${field.name} ?? ''`,
      label: `this.texts.text(${constant}[key] ?? key)`,
      before: `/** What the groups are called. */
const ${constant}: Readonly<Record<string, string>> = {
  ${field.options.map(({ value, label }) => `'${value}': ${quote(label)}`).join(',\n  ')},
};`,
      injects: '  private readonly texts = inject(Texts);',
    };
  }
  return { key: `one.${readable(field)} ?? '–'`, label: 'key' };
}

/**
 * What all of them come to, group by group, the largest first.
 *
 * @param say.entity, say.empty, say.title, say.doc
 * @param say.by fields that make the groups, the first the entity has
 * @param say.key code about `one` that names its group, instead of a field
 * @param say.sum fields that are added up, the first the entity has. Otherwise they are counted.
 * @param say.part, say.value what the two columns are called
 */
export const tally = (say) =>
  Object.assign(tallied(say), {
    preset: (at) => {
      const { by, sum, ...others } = say;
      const entity = entityOf(say.entity);
      return (
        by &&
        breakdownPreset(at, {
          ...others,
          by: readable(groupedBy(entity, by)),
          sum: sum && fieldOf(entity, sum, ['money', 'number'])?.name,
        })
      );
    },
  });

const tallied = family((at, say) => {
  const entity = entityOf(say.entity);
  const { plural, variable } = namesOf(entity);
  const sum = say.sum && fieldOf(entity, say.sum, ['money', 'number']);
  const groups = say.key
    ? { key: say.key, label: 'key' }
    : groupsOf(at, entity, say.by);
  const base = several(at, say.entity, {
    request: '{ pageSize: 100 }',
    empty: say.empty,
    with: say.with,
  });
  return dress(
    at,
    say,
    { base: { ...base, inputs: [] } },
    {
      skeleton: 'list',
      injects: [base.injects, groups.injects].filter(Boolean).join('\n'),
      before: groups.before,
      options: [number('count', 'How many groups at most', 6, 1, 20)],
      inputs: [
        { name: 'entries', type: 'readonly ChartSlice[]', value: 'entries()' },
        { name: 'format', type: 'Intl.NumberFormatOptions', value: 'format()' },
      ],
      members: `  protected readonly format = computed(() => (${formatOf(sum)}));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of ${itemsOf(plural)}) {
      const key = String(${groups.key});
      totals.set(key, (totals.get(key) ?? 0) + ${amountOf(sum)});
    }
    return [...totals]
      .map(([key, value]) => ({ label: ${groups.label}, value }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });`,
      designs: {
        one: {
          doc: 'The largest first, each with a bar as long as it is large.',
          template: `<core-breakdown-table hideLabel hideShares [label]="options().title" partLabel="${say.part}" valueLabel="${say.value}" [parts]="entries()" [format]="format()" />`,
        },
      },
      mount: {
        ...base.mount,
        seed: {
          ...base.mount.seed,
          value: `{ ${plural}: ${entity.propertyName}Mother.list(4) }`,
        },
      },
      proof: undefined,
      tests: [
        `  it('names the groups and what they come to', async () => {
    mount${at.name}();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });`,
        `  it('shows no more groups than the market wants', async () => {
    mount${at.name}({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });`,
      ],
    },
  );
});

/**
 * How far something is: what counts so far against what it takes.
 *
 * @param say.entity what is counted
 * @param say.done the status of those that count
 * @param say.sum fields that are added up. Otherwise they are counted.
 * @param say.span `[from, until]`: the days from one to the other are added up
 * @param say.whole field whose total it takes, such as what a budget holds
 * @param say.filters, say.kind which ones at all, as code
 * @param say.target what it takes. Without it, all of them together.
 * @param say.mine fields that name the one signed in
 * @param say.reached, say.open what the two are
 */
export const meter = family((at, say) => {
  const entity = entityOf(say.entity);
  const { plural, variable } = namesOf(entity);
  const sum = say.sum && fieldOf(entity, say.sum, ['number']);
  const done = statusOf(entity, say.done);
  const mine = mineOf(entity, say.mine);
  const filters = [say.filters, mine?.filter].filter(Boolean).join(', ');
  const base = several(at, say.entity, {
    request: filters
      ? `{ filters: { ${filters} }, pageSize: 100 }`
      : '{ pageSize: 100 }',
    empty: say.empty,
  });
  const whole = say.whole && fieldOf(entity, [say.whole]);
  const [from, until] = say.span ?? [];
  const each = sum || from ? 7 : 1;
  const seeded = [
    done && `status: '${done}'`,
    say.filters,
    sum &&
      `${sum.name}: ${sum.kind === 'money' ? "{ amount: 7, currency: 'EUR' }" : each}`,
    // The same field is already there when the whole is the sum of them all.
    whole &&
      whole.name !== sum?.name &&
      `${whole.name}: { amount: 10, currency: 'EUR' }`,
    from && `${from}: '2026-03-02T00:00:00Z', ${until}: '2026-03-08T00:00:00Z'`,
    mine?.seed,
  ]
    .filter(Boolean)
    .join(', ');
  const counted = from
    ? `Math.round((Date.parse(one.${until}) - Date.parse(one.${from})) / 86_400_000) + 1`
    : amountOf(sum);
  const unit = sum?.kind === 'money' ? ' unit="money"' : '';
  const target = say.target ? 'options().target' : 'target()';
  return dress(
    at,
    say,
    { base: { ...base, inputs: [] } },
    {
      skeleton: 'bar',
      injects: [base.injects, mine && SESSION].filter(Boolean).join('\n'),
      options: say.target
        ? [number('target', 'What it takes', say.target, 1, say.target * 10)]
        : [],
      inputs: [
        { name: 'value', type: 'number', value: 'value()' },
        {
          name: 'target',
          type: 'number',
          value: say.target ? 'options.target' : 'target()',
        },
      ],
      members: `  private readonly all = computed(() => ${itemsOf(plural)});
  protected readonly value = computed(() =>
    this.all()
      ${done ? `.filter(({ status }) => status === '${done}')` : ''}
      .reduce((total, ${sum || from ? 'one' : '_'}) => total + ${counted}, 0),
  );
${
  say.target
    ? ''
    : whole
      ? `  protected readonly target = computed(() => this.all().reduce((total, one) => total + ${amountOf(whole)}, 0));`
      : '  protected readonly target = computed(() => this.all().length);'
}`,
      designs: {
        one: {
          doc: 'A long bar with how much there is, and what is left.',
          template: `<core-goal [label]="options().title | text" [value]="value()" [target]="${target}"${unit} reached="${say.reached}" open="${say.open}" />`,
        },
      },
      mount: {
        ...base.mount,
        seed: {
          ...base.mount.seed,
          value: `{ ${plural}: ${entity.propertyName}Mother.list(4${seeded ? `, { ${seeded} }` : ''}) }`,
        },
      },
      proof: undefined,
      tests: [
        `  it('adds up what counts', async () => {
    mount${at.name}();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('${Math.min(4 * each, say.target ?? (whole ? 40 : 4))}');
  });`,
      ],
    },
  );
});

/**
 * The time until the next one starts.
 *
 * @param say.entity, say.status which ones
 * @param say.when fields with the moment, the first the entity has
 * @param say.mine fields that name the one signed in
 * @param say.linkLabel
 */
export const countdown = family((at, say) => {
  const entity = entityOf(say.entity);
  const { plural, variable, propertyName, typeName } = namesOf(entity);
  const when = fieldOf(entity, say.when, ['date']);
  const mine = mineOf(entity, say.mine);
  const status = say.status && statusOf(entity, say.status);
  const filters = [status && `status: '${status}'`, say.filters, mine?.filter]
    .filter(Boolean)
    .join(', ');
  const base = several(at, say.entity, {
    request: `{ sort: '${when.name}', ${filters ? `filters: { ${filters} }, ` : ''}pageSize: 50 }`,
    empty: say.empty,
  });
  const seeded = [
    `id: 'demo:1'`,
    status && `status: '${status}'`,
    say.filters,
    mine?.seed,
    `${when.name}: '2030-05-04T10:00:00Z'`,
  ]
    .filter(Boolean)
    .join(', ');
  const path = detailPathFor(domainOf(at.domain), entity);
  const [one] = base.resources;
  return dress(
    at,
    say,
    { base: { ...base, inputs: [] } },
    {
      skeleton: 'card',
      injects: [base.injects, mine && SESSION].filter(Boolean).join('\n'),
      resources: [{ ...one, isEmpty: '!next()' }],
      options: [text('link', 'Text of the link', say.linkLabel)],
      parts: timeLeftParts(),
      inputs: [
        { name: 'next', type: `${typeName} | undefined`, value: 'next()' },
      ],
      members: `  /** The first one that hasn’t started yet. */
  protected readonly next = computed(() =>
    ${itemsOf(plural)}.find((one) => Date.parse(one.${when.name} ?? '') > Date.now()),
  );
${timeLeftMembers(`this.next()?.${when.name}`)}`,
      wrapDesigns: (inside) => `@if (next(); as one) {
  ${inside}
}`,
      designs: {
        one: {
          doc: 'Its name, and the days, hours and minutes until it starts.',
          template: `<p class="name">{{ next()! | ${propertyName}Title }}</p>
${timeBoxes()}
${path ? `<a dsLink [coreMarketLink]="'${path}/' + next()!.id">{{ options().link | text }}</a>` : ''}`,
          styles: `${TIME_BOXES}
.name { margin: 0 0 calc(var(--space) * 3); font-weight: 600; }
a { display: inline-block; margin-block-start: calc(var(--space) * 3); ${MUTED} }`,
        },
      },
      mount: {
        ...base.mount,
        seed: {
          ...base.mount.seed,
          value: `{ ${plural}: [${entity.propertyName}Mother.build({ ${seeded} })] }`,
        },
      },
      proof: undefined,
      tests: [
        `  it('counts down to the next one', async () => {
    mount${at.name}();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });`,
        `  it('says when nothing is coming', async () => {
    mount${at.name}({ seed: { ${plural}: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText(${quote(say.empty)})).toBeInstanceOf(HTMLElement);
  });`,
      ],
    },
  );
});
