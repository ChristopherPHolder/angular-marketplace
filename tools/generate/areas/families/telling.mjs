/** Small things that tell or lead: buttons, notices, promises, counters, ways back, and one thing of somebody's own. */
import { entityOf } from '../about.mjs';
import { detailPathFor, domainOf } from '../domain.mjs';
import { optionsConstant } from '../fields-view.mjs';
import { plain } from '../code.mjs';
import { flag, literal, quote, text } from '../options.mjs';
import { injectStore, namesOf, seedOf, several } from './about.mjs';
import { MUTED, PLAIN_LIST, boxes, dress, family } from './dress.mjs';
import { attributesOf, rowsFrom } from './rows.mjs';

const cells = (row) => row.split('|').map((cell) => cell.trim());
const aOrAn = (word) => (/^[aeiou]/i.test(word) ? `an ${word}` : `a ${word}`);

/** `listingId` → what the page has to be about, and what to say when it isn't. */
const aboutId = (id) => ({
  id,
  member: id,
  hint: `Open ${aOrAn(
    id
      .replace(/Id$/, '')
      .replace(/([A-Z])/g, ' $1')
      .toLowerCase(),
  )} to see this`,
});

/**
 * One thing to do.
 *
 * @param say.icon, say.label, say.text what it is, and why one would
 * @param say.action a name from the map, run with what the page is about. The
 *   button hides where nobody answers it.
 * @param say.path a page of the market to go to instead
 * @param say.run code of its own instead, with `say.injects`, and `say.done`
 *   for what the button says afterwards
 * @param say.when code: whether it can be done at all
 * @param say.quiet true for a small button among others, without the word about it
 * @param say.about the id it needs, `listingId` unless said otherwise. Or `null`.
 * @param say.seed, say.fixtures, say.testing, say.tests what tests need when `when` asks for more
 */
export const action = family((at, say) => {
  const { icon, about = 'listingId', done } = say;
  const [kind] = ['action', 'path', 'run'].filter((one) => say[one]);
  const isLink = kind === 'path';
  const params = about ? `{ ${about}: this.${about} ?? '' }` : '{}';
  const button = (looks, content) =>
    isLink
      ? `<a dsButton ${looks} coreMarketLink="${say.path}" [marketLinkParams]="params()">${content}</a>`
      : `<button type="button" dsButton ${looks} [loading]="busy()" (click)="pressed.emit()">${content}</button>`;
  const label = '{{ label() | text }}';
  const content = `<ds-icon name="${icon}" /> ${label}`;
  return dress(
    at,
    { title: say.label, ...say },
    {
      base: {
        testing: [`${at.domain}/testing`, ...(say.testing ?? [])],
      },
    },
    {
      skeleton: 'bar',
      above: '',
      about: about ? aboutId(about) : undefined,
      injects: [
        kind === 'action' && '  private readonly actions = inject(Actions);',
        (kind === 'run' || (isLink && say.when)) &&
          !say.withoutStore &&
          injectStore(at),
        say.injects,
      ]
        .filter(Boolean)
        .join('\n'),
      options: say.quiet ? [] : [text('text', 'Why one would', say.text)],
      inputs: [
        { name: 'label', type: 'string', value: 'label()' },
        ...(isLink
          ? [{ name: 'params', type: 'Params', value: 'params' }]
          : [{ name: 'busy', type: 'boolean', value: 'working.isBusy()' }]),
      ],
      outputs: isLink ? [] : [{ name: 'pressed', call: 'press()' }],
      wrapDesigns: (inside) =>
        kind === 'action' || say.when
          ? `@if (isAvailable()) {
  ${inside}
}`
          : isLink
            ? inside
            : `${inside}
@if (working.problem(); as problem) {
  <ds-alert tone="danger">{{ problem | text }}</ds-alert>
}`,
      members: isLink
        ? `  protected readonly params: Params = ${about ? `this.${about} ? ${params.replace(" ?? ''", '')} : {}` : '{}'};
  protected readonly label = signal(this.options.title);
${say.when ? `  protected readonly isAvailable = computed(() => ${say.when});` : ''}`
        : `  protected readonly working = new Attempt();
  private readonly isDone = signal(false);
  protected readonly label = computed(() => (this.isDone() ? ${quote(done ?? say.label)} : this.options.title));
${kind === 'action' || say.when ? `  protected readonly isAvailable = computed(() => ${say.when ?? `this.actions.isAvailable('${say.action}')`});\n` : ''}
  protected async press(): Promise<void> {
    const isDone = await this.working.run(${kind === 'action' ? `() => this.actions.run({ name: '${say.action}', params: ${params} })` : `async () => ${say.run}`});
    this.isDone.set(isDone);
  }`,
      designs: {
        one: say.quiet
          ? {
              doc: 'A small button, for among others.',
              template: button('variant="secondary" size="small"', content),
              styles: ':host { display: inline-block; }',
            }
          : {
              doc: 'A large button with a word about it below.',
              template: `${button('size="large" wide', content)}
<p>{{ options().text | text }}</p>`,
              styles: `:host { display: block; max-inline-size: 28rem; }
p { margin: calc(var(--space) * 2) 0 0; ${MUTED} font-size: 0.875rem; text-align: center; }`,
            },
      },
      mount: {
        context: about ? `{ ${about}: 'demo:1' }` : undefined,
        seed: seedOf(at, say.seed ?? '{}'),
        fixtures: say.fixtures,
        providers: [
          ...(kind === 'action' ? ['provideActionsFake()'] : []),
          ...(say.providers ?? []),
        ],
        arrange: say.arrange,
        returns: say.returns,
      },
      proof:
        kind === 'path'
          ? { by: 'Role', text: `'link', { name: ${quote(say.label)} }` }
          : { by: 'Role', text: `'button', { name: ${quote(say.label)} }` },
      tests: [
        ...{
          action: () => [
            `  it('hands over what the page is about', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: ${quote(say.label)} }));

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toEqual([{ name: '${say.action}', params: { ${about ? `${about}: 'demo:1'` : ''} } }]);
  });`,
            `  it('isn’t there when nobody can do it', async () => {
    mount${at.name}();
    await screen.findByRole('button', { name: ${quote(say.label)} });

    TestBed.inject(ActionsFake).setUnavailable('${say.action}');

    await expect.poll(() => screen.queryByRole('button')).toBeNull();
  });`,
          ],
          path: () => [
            `  it('leads to the page where it happens', async () => {
    mount${at.name}();

    const link = await screen.findByRole('link', { name: ${quote(say.label)} });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/${say.path}${about ? `?${about}=demo:1` : ''}');
  });`,
          ],
          run: () => [
            `  it('does it, and says so', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: ${quote(say.label)} }));

    expect(await screen.findByRole('button', { name: ${quote(done ?? say.label)} })).toBeInstanceOf(HTMLElement);${say.testDone ? `\n    ${say.testDone}` : ''}
  });`,
          ],
        }[kind](),
        ...(say.tests ?? []),
      ],
    },
  );
});

/**
 * Something to know right now.
 *
 * @param say.text, say.title what it says
 * @param say.link `{ label, path }`, or say.action `{ label, name }`
 * @param say.when code: whether to show it, with `say.injects`
 * @param say.testWhen `{ name, arrange, … }` a test of when it doesn't show
 */
export const notice = family((at, say) => {
  const { tone = 'info', link } = say;
  const way = link
    ? `<a dsLink [coreMarketLink]="options().path">{{ options().link | text }}</a>`
    : '';
  const words = '{{ options().text | text }}';
  const arrange = say.arrange;
  return dress(
    at,
    say,
    {
      base: {
        mount: { seed: seedOf(at, '{}') },
        testing: [`${at.domain}/testing`, ...(say.testing ?? [])],
      },
    },
    {
      above: '',
      skeleton: 'bar',
      injects: say.injects,
      styles:
        ':host { display: block; container-type: inline-size; } :host:empty { display: none; }',
      options: [
        text('text', 'What it says', say.text),
        ...(link
          ? [
              text('link', 'Text of the link', link.label),
              text('path', 'Where it leads', link.path),
            ]
          : []),
        flag('canClose', 'Can be closed', say.canClose ?? true),
      ],
      outputs: [{ name: 'closed', call: 'isClosed.set(true)' }],
      members: `  protected readonly isClosed = signal(false);
  protected readonly isShown = computed(() => !this.isClosed()${say.when ? ` && ${say.when}` : ''});`,
      wrapDesigns: (inside) => `@if (isShown()) {
  ${inside}
}`,
      designs: {
        alert: {
          doc: 'A box among the rest of the page, with a heading.',
          template: `<ds-alert tone="${tone}" [heading]="options().title | text" [closeLabel]="options().canClose ? ('Close' | text) : ''" (closed)="closed.emit()">
  ${words}
  ${way}
</ds-alert>`,
        },
        bar: {
          doc: 'A strip from edge to edge, on top of everything.',
          template: `<ds-banner [label]="options().title | text" [closeLabel]="options().canClose ? ('Close' | text) : ''" (openChange)="closed.emit()">
  <strong>{{ options().title | text }}</strong> ${words} ${way}
</ds-banner>`,
        },
      },
      mount: {
        seed: seedOf(at, '{}'),
        providers: say.providers ?? [],
        arrange,
      },
      proof: `${quote(say.text)}, { exact: false }`,
      tests: [
        `  it('is gone once somebody closed it', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByText(${quote(say.text)}, { exact: false })).toBeNull();
  });`,
        link &&
          `  it('leads on', async () => {
    mount${at.name}();

    const link = await screen.findByRole('link', { name: ${quote(link.label)} });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/${link.path}');
  });`,
        say.testWhen,
      ].filter(Boolean),
    },
  );
});

/** A promise somebody checked. Columns: name | text, and maybe who and when. */
const PROMISES = 'name:What was checked|text:What it means';
export const badge = family(
  (at, given) => {
    const say = { columns: PROMISES, icon: 'shield', ...given };
    const { icon } = say;
    const feed = rowsFrom(
      at,
      { rowsLabel: 'What was checked', ...say },
      'checks',
      'Check',
    );
    const { table } = feed;
    const cell = (name, row = 'check') => table.show(name, row);
    const when = table.has('day') ? cell('day') : '';
    const by = table.has('by') ? cell('by') : '';
    const small = [by, when].filter(Boolean).join(' · ');
    const [first] = say.rows.map(cells);
    return dress(at, say, feed, {
      skeleton: 'row',
      designs: {
        one: {
          doc: 'Everything that was checked, with who did it and what it means.',
          template: `<ul>
  @for (check of checks(); track check.name) {
    <li>
      <ds-icon name="${icon}" [size]="28" />
      <div>
        <strong>${cell('name')}</strong>
        <p>${cell('text')}</p>
        ${small ? `<small>${small}</small>` : ''}
      </div>
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
ul { ${boxes('16rem')} }
li { display: grid; grid-template-columns: auto 1fr; gap: calc(var(--space) * 3); }
ds-icon { color: var(--color-success); }
p { margin: 0; }
small { ${MUTED} }`,
        },
      },
      tests: [
        `  it('names everything that was checked', async () => {
    mount${at.name}();

    expect(await screen.findAllByRole('listitem')).toHaveLength(${say.rows.length});
  });`,
        `  it('explains what a promise means', async () => {
    mount${at.name}();

    expect(await screen.findByText(${quote(first[table.names.indexOf('text')])})).toBeInstanceOf(HTMLElement);
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: PROMISES, ...say }),
);

/**
 * How much waits for somebody.
 *
 * @param say.counts `[{ name, label, icon, path, count: 'this.store.count(…)' }]`
 * @param say.expected what a test finds: `{ seed, counts: [2, 0] }`
 */
export const counter = family((at, say) => {
  const type = `${at.name}Count`;
  const { counts, expected } = say;
  const total = expected.counts.reduce((sum, one) => sum + one, 0);
  const TOTAL = `  protected readonly total = computed(() => this.counts().reduce((sum, { count }) => sum + count, 0));`;
  return dress(
    at,
    say,
    {
      base: {
        mount: {},
        testing: [`${at.domain}/testing`, ...(say.testing ?? [])],
        injects: [say.withoutStore ? '' : injectStore(at), say.injects]
          .filter(Boolean)
          .join('\n'),
      },
    },
    {
      headless: ['button'],
      usual: counts.length > 1 ? 'list' : 'button',
      skeleton: 'bar',
      parts: [
        plain(
          type,
          `/** One number, and where it leads. */
export interface ${type} {
  readonly name: string;
  readonly icon: IconName;
  readonly path: string;
  readonly count: number;
}`,
          { isPrivate: true },
        ),
      ],
      inputs: [
        { name: 'counts', type: `readonly ${type}[]`, value: 'counts()' },
      ],
      members: `${counts
        .map((one) =>
          one.signal ? '' : `  private readonly ${one.name} = ${one.count};`,
        )
        .filter(Boolean)
        .join('\n')}
  protected readonly counts = computed((): readonly ${type}[] => [
    ${counts.map((one) => `{ name: ${quote(one.label)}, icon: '${one.icon}', path: '${one.path}', count: ${one.signal ?? `this.${one.name}() ?? 0`} }`).join(',\n    ')},
  ]);`,
      designs: {
        button: {
          doc: 'A button with a sign and a word, and the number on it.',
          template: `@let one = counts()[0];
<a dsButton variant="secondary" size="small" [coreMarketLink]="one.path">
  <ds-icon [name]="one.icon" /> {{ one.name | text }}
  <ds-notification-dot [count]="total()" [label]="'{count} waiting' | text: { count: total() }" [visible]="total() > 0" />
</a>`,
          members: TOTAL,
        },
        list: {
          doc: 'One line each, with the number at the end.',
          template: `<ul>
  @for (one of counts(); track one.name) {
    <li>
      <a [coreMarketLink]="one.path">
        <ds-icon [name]="one.icon" /> <span>{{ one.name | text }}</span> <strong>{{ one.count | number }}</strong> <ds-icon name="chevron-right" />
      </a>
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
a { display: grid; grid-template-columns: auto 1fr auto auto; align-items: center; gap: calc(var(--space) * 3); min-block-size: 44px; border-block-end: 1px solid var(--color-border); color: inherit; text-decoration: none; }`,
        },
      },
      mount: {
        ...(expected.seed
          ? { seed: seedOf(at, expected.seed) }
          : { seed: seedOf(at, '{}') }),
        providers: say.providers ?? [],
        arrange: expected.arrange,
      },
      tests: [
        `  it('counts what there is', async () => {
    mount${at.name}();
    const first = await screen.findByRole('link', { name: /${counts[0].label}/ });

    await expect.poll(() => first.textContent).toContain('${expected.counts[0]}');
    await expect.poll(() => first.getAttribute('href')).toBe('/wheels/${counts[0].path}');
  });`,
        counts.length > 1 &&
          `  it('has a line for each, with its number', async () => {
    mount${at.name}();

    expect(await screen.findAllByRole('listitem')).toHaveLength(${counts.length});
    await expect.poll(() => screen.getByRole('link', { name: /${counts.at(-1).label}/ }).textContent).toContain('${expected.counts.at(-1)}');
  });`,
        counts.length === 1 &&
          `  it('says how many wait to who can’t see the dot', async () => {
    mount${at.name}();

    expect(await screen.findByRole('link', { name: /${total} waiting/ })).toBeInstanceOf(HTMLElement);
  });`,
      ].filter(Boolean),
    },
  );
});

/**
 * The way back up.
 *
 * @param say.entity what the page is about, whose way it is
 * @param say.steps code: `[{ label, path }]` from the entity, the page itself last
 * @param say.expected the labels a test finds
 */
export const trail = family((at, say) => {
  const entity = entityOf(say.entity);
  const { variable, typeName, plural, propertyName } = namesOf(entity);
  const id = `${variable}Id`;
  const domain = domainOf(at.domain);
  const call = domain.main === entity ? 'one' : variable;
  const [first, ...others] = say.expected;
  const last = others.at(-1) ?? first;
  const before = say.expected.at(-2);
  return dress(
    at,
    say,
    {
      base: {
        injects: `${injectStore(at)}\n  private readonly market = inject(MarketStore);`,
        about: aboutId(id),
        resources: [
          {
            name: variable,
            call: `this.store.${call}(() => this.${id})`,
            failed: 'We couldn’t find the way back',
          },
        ],
        testing: [
          `${at.domain}/testing`,
          `entities/${say.entity}/testing`,
          `entities/${say.entity}/data-access`,
        ],
      },
    },
    {
      above: '',
      skeleton: 'bar',
      parts: [
        plain(
          `${at.name}Step`,
          `/** One step up. */
export interface ${at.name}Step {
  readonly label: string;
  /** Within the market. */
  readonly path: string;
}`,
          { isPrivate: true },
        ),
      ],
      inputs: [
        { name: 'steps', type: `readonly ${at.name}Step[]`, value: 'steps()' },
        { name: 'market', type: 'string', value: 'name()' },
      ],
      members: `  protected readonly name = computed(() => this.market.configuration().market);
  protected readonly steps = computed((): readonly ${at.name}Step[] => {
    const ${variable} = this.${variable}.hasValue() ? this.${variable}.value() : undefined;
    return ${variable} ? ${say.steps} : [];
  });`,
      designs: {
        one: {
          doc: 'All steps, with the ones in the middle folded when there are many.',
          template: `<ds-breadcrumb [label]="options().title | text" [moreLabel]="'Show the steps in between' | text" [items]="items()" />`,
          members: `  protected readonly items = computed((): BreadcrumbItem[] =>
    this.steps().map(({ label, path }, index, all) => (index === all.length - 1 ? { label } : { label, link: marketUrl(this.market(), path) })),
  );`,
        },
      },
      mount: {
        context: `{ ${id}: 'demo:1' }`,
        seed: seedOf(at, `{ ${plural}: [${variable}] }`),
        repository: `${typeName}RepositoryFake`,
        fixtures: `const ${variable} = ${propertyName}Mother.build({ id: 'demo:1', ${say.with} });`,
      },
      proof: undefined,
      tests: [
        `  it('leads up from where somebody is', async () => {
    mount${at.name}();

    expect(await screen.findByRole('link', { name: ${quote(before)} })).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(${quote(last)}).getAttribute('aria-current')).toBe('page');
  });`,
        `  it('has a link for every step but the one somebody is at', async () => {
    mount${at.name}();

    await screen.findByRole('link', { name: ${quote(before)} });
    expect(screen.getAllByRole('link').map((link) => link.textContent?.trim())).toEqual(${literal(say.expected.slice(0, -1))});
  });`,
      ],
    },
  );
});

/** The usual way of a thing, from its first state on. */
export function wayOf(entity) {
  const byValue = new Map(entity.statuses.map((one) => [one.value, one]));
  const way = [];
  let [at] = entity.statuses;
  while (at && !way.includes(at.value)) {
    way.push(at.value);
    at = byValue.get(
      at.next?.find(
        (one) => !way.includes(one) && byValue.get(one)?.tone !== 'danger',
      ),
    );
  }
  return way;
}

/**
 * Something of somebody's own, and how far it is: the newest one.
 *
 * @param say.entity what it is, @param say.way its usual states in order
 * @param say.with, say.status the one a test looks at
 * @param say.moments `[['Sent', 'sentAt'], …]`, @param say.note a template about `one`
 * @param say.next what to say about each state: `{ paid: 'The seller packs it now.' }`
 * @param say.path where all about it is, when it isn't the page of the entity
 * @param say.of the entity it belongs to. On a page about one, only what is about that counts.
 */
export const progress = family((at, say) => {
  const entity = entityOf(say.entity);
  const { variable, plural, typeName, propertyName } = namesOf(entity);
  const id =
    say.of && `${entityOf(say.of).variable.replace(/^shop$/, 'store')}Id`;
  const filters = [
    say.filters,
    id && `...(this.${id} && { ${id}: this.${id} })`,
  ]
    .filter(Boolean)
    .join(', ');
  const base = several(at, say.entity, {
    request: `{ ${[`sort: '${say.sort ?? entity.sort}'`, filters && `filters: { ${filters} }`, 'pageSize: 1'].filter(Boolean).join(', ')} }`,
    empty: say.empty,
    seed: `{ ${plural}: [${variable}] }`,
    fixtures: `const ${variable} = ${propertyName}Mother.build({ id: 'demo:1', status: '${say.status}'${say.with ? `, ${say.with}` : ''} });`,
  });
  if (id) {
    base.injects += `\n  private readonly ${id} = this.widget.context['${id}'];`;
  }
  const constant = optionsConstant(entity);
  const path =
    say.path ??
    (detailPathFor(domainOf(at.domain), entity)
      ? `${detailPathFor(domainOf(at.domain), entity)}/`
      : undefined);
  const link = path
    ? `<a dsLink [coreMarketLink]="'${path}'${path.endsWith('/') ? ' + one().id' : ''}">{{ '${say.linkLabel ?? 'See everything'}' | text }}</a>`
    : '';
  const name = `{{ one() | ${propertyName}Title }}`;
  const way = say.way ?? wayOf(entity);
  const status = entity.statuses.find(({ value }) => value === say.status);
  const next = say.next ?? {};
  const NEXT = `/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<${typeName}Status, string>>> = {
  ${Object.entries(next)
    .map(
      ([value, words]) =>
        `${/-/.test(value) ? `'${value}'` : value}: ${quote(words)}`,
    )
    .join(',\n  ')},
};`;
  const NEXT_MEMBER =
    '  protected readonly next = computed(() => NEXT[this.one().status]);';
  const hint = `@if (next(); as words) {
  <p>{{ words | text }}</p>
}`;
  const WAY = `  protected readonly statuses = ${constant};
  protected readonly way: readonly ${typeName}Status[] = [${way.map((one) => `'${one}'`).join(', ')}];`;
  const moments = say.moments ?? [];
  return dress(
    at,
    say,
    { base: { ...base, inputs: [] } },
    {
      skeleton: 'card',
      inputs: [
        { name: 'one', type: typeName, value: `${plural}.value().items[0]` },
      ],
      designs: {
        one: {
          doc: 'Every state on its way, when it got there, and what happens next.',
          template: `<div class="head"><strong>${name}</strong> ${link}</div>
<core-status-way [status]="one().status" [statuses]="statuses" [way]="way" />
${hint}
${moments.length ? '<core-moments [moments]="moments()" />' : ''}`,
          styles: `.head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: calc(var(--space) * 3); margin-block-end: calc(var(--space) * 3); }
p { margin-block: calc(var(--space) * 3); }`,
          before: NEXT,
          members: `${WAY}
${NEXT_MEMBER}
${
  moments.length
    ? `  protected readonly moments = computed((): readonly Moment[] => [
    ${moments.map(([label, field]) => `{ label: '${label}', at: this.one().${field} }`).join(',\n    ')},
  ]);`
    : ''
}`,
        },
      },
      proof: `${propertyName}Title(${variable})`,
      tests: [
        `  it('says how far it is', async () => {
    mount${at.name}();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain(${quote(status.label)});
  });`,
        next[say.status] &&
          `  it('says what happens next', async () => {
    mount${at.name}();

    expect(await screen.findByText(${quote(next[say.status])})).toBeInstanceOf(HTMLElement);
  });`,
      ].filter(Boolean),
    },
  );
});

/**
 * One thing worth a closer look: the newest that fits.
 *
 * @param say.entity, say.filters, say.sort which one
 * @param say.picture, say.heading, say.words, say.small code or templates about `one()`
 * @param say.path where it leads, the page of the entity unless said otherwise
 * @param say.linkLabel, say.first how a test knows it
 */
export const spotlight = family((at, say) => {
  const entity = entityOf(say.entity);
  const { variable, plural, typeName, propertyName } = namesOf(entity);
  const base = several(at, say.entity, {
    request: `{ ${[`sort: '${say.sort ?? entity.sort}'`, say.filters && `filters: { ${say.filters} }`, 'pageSize: 1'].filter(Boolean).join(', ')} }`,
    empty: say.empty,
    seed: `{ ${plural}: [${variable}] }`,
    fixtures: `const ${variable} = ${propertyName}Mother.build({ id: 'demo:1'${say.with ? `, ${say.with}` : ''} });`,
  });
  const path = say.path
    ? `'${say.path}'`
    : `'${detailPathFor(domainOf(at.domain), entity)}/' + one().id`;
  const name = `{{ one() | ${propertyName}Title }}`;
  const { small, words, mark } = say;
  const picture = say.picture
    ? `<ds-image class="picture" ratio="4 / 3" [src]="${say.picture}" alt="" />`
    : `<span class="picture mark"><ds-icon name="${entity.icon}" [size]="40" /></span>`;
  const MARK = say.picture
    ? ''
    : `.mark { display: grid; place-content: center; min-block-size: 5rem; background: color-mix(in srgb, var(--color-primary) 12%, transparent); color: var(--color-primary); }`;
  return dress(
    at,
    say,
    { base: { ...base, inputs: [] } },
    {
      headless: ['one'],
      skeleton: 'card',
      options: [text('link', 'Text of the link', say.linkLabel)],
      inputs: [
        { name: 'one', type: typeName, value: `${plural}.value().items[0]` },
      ],
      designs: {
        one: {
          doc: 'Picture and words beside each other, with a lot of room.',
          template: `<div class="wide">
  ${picture}
  <div class="words">
    <p class="over">{{ options().title | text }}</p>
    <h2>${name}</h2>
    ${words ? `<p>${words}</p>` : ''}
    ${small ? `<p class="small">${small}</p>` : ''}
    <a dsButton size="large" [coreMarketLink]="${path}">{{ options().link | text }}</a>
  </div>
</div>`,
          styles: `.wide { display: grid; gap: calc(var(--space) * 6); }
@container (width >= 44rem) { .wide { grid-template-columns: 1fr 1fr; align-items: center; } }
.picture { overflow: hidden; border-radius: var(--radius); }
${MARK}
.over { margin: 0; color: var(--color-primary); font-weight: 600; }
h2 { margin: calc(var(--space) * 2) 0; font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading); text-wrap: balance; }
p { max-inline-size: 55ch; }
.small { ${MUTED} }`,
        },
      },
      proof: `${propertyName}Title(${variable})`,
      tests: [
        `  it('leads to all about it', async () => {
    mount${at.name}();

    const link = await screen.findByRole('link', { name: ${quote(say.linkLabel)} });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/${say.path ?? `${detailPathFor(domainOf(at.domain), entity)}/demo:1`}');
  });`,
        mark,
        ...(say.tests ?? []),
      ].filter(Boolean),
    },
  );
});
