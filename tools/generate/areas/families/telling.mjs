/** Small things that tell or lead: buttons, notices, promises, counters, ways back, and one thing of somebody's own. */
import { entityOf } from '../about.mjs';
import { detailPathFor, domainOf } from '../domain.mjs';
import { optionsConstant } from '../fields-view.mjs';
import { plain } from '../code.mjs';
import { flag, quote, text } from '../options.mjs';
import { injectStore, namesOf, seedOf, several } from './about.mjs';
import { BOX, MUTED, PLAIN_LIST, boxes, dress, family } from './dress.mjs';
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
 * @param say.about the id it needs, `listingId` unless said otherwise. Or `null`.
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
  const whole = (looks) => button(looks, `<ds-icon name="${icon}" /> ${label}`);
  const why = '{{ options().text | text }}';
  return dress(
    at,
    { title: say.label, ...say },
    {
      base: {
        mount: { seed: seedOf(at, '{}') },
        testing: [`${at.domain}/testing`],
      },
    },
    {
      skeleton: 'bar',
      above: '',
      about: about ? aboutId(about) : undefined,
      injects: [
        kind === 'action' && '  private readonly actions = inject(Actions);',
        kind === 'run' && !say.withoutStore && injectStore(at),
        say.injects,
      ]
        .filter(Boolean)
        .join('\n'),
      options: [text('text', 'Why one would', say.text)],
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
  protected readonly label = signal(this.options.title);`
        : `  protected readonly working = new Attempt();
  private readonly isDone = signal(false);
  protected readonly label = computed(() => (this.isDone() ? ${quote(done ?? say.label)} : this.options.title));
${kind === 'action' || say.when ? `  protected readonly isAvailable = computed(() => ${say.when ?? `this.actions.isAvailable('${say.action}')`});\n` : ''}
  protected async press(): Promise<void> {
    const isDone = await this.working.run(${kind === 'action' ? `() => this.actions.run({ name: '${say.action}', params: ${params} })` : `async () => ${say.run}`});
    this.isDone.set(isDone);
  }`,
      designs: {
        full: {
          doc: 'A large button with a word about it below.',
          template: `${whole('size="large" wide')}
<p>${why}</p>`,
          styles: `:host { display: block; max-inline-size: 28rem; }
p { margin: calc(var(--space) * 2) 0 0; ${MUTED} font-size: 0.875rem; text-align: center; }`,
        },
        compact: {
          doc: 'A quiet button, to stand among others.',
          template: whole('variant="secondary" size="small"'),
        },
        icon: {
          doc: 'Only the sign. What it does shows on pointing at it.',
          template: button(
            'variant="ghost" iconOnly [attr.aria-label]="label() | text" [dsTooltip]="label() | text"',
            `<ds-icon name="${icon}" />`,
          ),
        },
        bar: {
          doc: 'Stays at the bottom edge while somebody reads the page.',
          template: `<div class="bar">
  <p>${why}</p>
  ${whole('')}
</div>`,
          styles: `:host { position: sticky; inset-block-end: 0; z-index: 1; display: block; }
.bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: calc(var(--space) * 3); padding: calc(var(--space) * 3) calc(var(--space) * 4); border-block-start: 1px solid var(--color-border); background: var(--color-surface); box-shadow: var(--shadow); }
p { flex: 1 1 12rem; margin: 0; }`,
        },
        card: {
          doc: 'A box that explains it first.',
          template: `<ds-icon name="${icon}" [size]="32" />
<h3>${label}</h3>
<p>${why}</p>
${whole('')}`,
          styles: `:host { display: grid; justify-items: start; gap: calc(var(--space) * 2); max-inline-size: 24rem; ${BOX} }
:host > ds-icon { color: var(--color-primary); }
h3 { margin: 0; font: 600 1.25rem var(--font-heading); }
p { margin: 0 0 calc(var(--space) * 2); ${MUTED} }`,
        },
      },
      mount: {
        context: about ? `{ ${about}: 'demo:1' }` : undefined,
        seed: seedOf(at, '{}'),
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
      tests: {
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
  const { icon = 'info', tone = 'info', link } = say;
  const way = (looks) =>
    link
      ? `<a ${looks} [coreMarketLink]="options().path">{{ options().link | text }}</a>`
      : '';
  const close = `<button type="button" dsButton variant="ghost" size="small" iconOnly [attr.aria-label]="'Close' | text" (click)="closed.emit()"><ds-icon name="close" /></button>`;
  const words = '{{ options().text | text }}';
  const title = '{{ options().title | text }}';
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
        full: {
          doc: 'A box among the rest of the page, with a heading.',
          template: `<ds-alert tone="${tone}" [heading]="options().title | text" [closeLabel]="options().canClose ? ('Close' | text) : ''" (closed)="closed.emit()">
  ${words}
  ${way('dsLink')}
</ds-alert>`,
        },
        compact: {
          doc: 'One line, without a frame.',
          template: `<p><ds-icon name="${icon}" /> <span>${words}</span> ${way('dsLink')}</p>`,
          styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); margin: 0; font-size: 0.9375rem; }
ds-icon { color: var(--color-primary); }`,
        },
        bar: {
          doc: 'A strip from edge to edge, on top of everything.',
          template: `<ds-banner [label]="options().title | text" [closeLabel]="options().canClose ? ('Close' | text) : ''" (openChange)="closed.emit()">
  <strong>${title}</strong> ${words} ${way('dsLink')}
</ds-banner>`,
        },
        card: {
          doc: 'Large and in the middle, for a page that is about it.',
          template: `<div class="card">
  <ds-icon name="${icon}" [size]="40" />
  <h2>${title}</h2>
  <p>${words}</p>
  ${way('dsButton')}
</div>`,
          styles: `.card { display: grid; justify-items: center; gap: calc(var(--space) * 3); padding: calc(var(--space) * 8) calc(var(--space) * 5); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 10%, var(--color-surface)); text-align: center; }
ds-icon { color: var(--color-primary); }
h2 { margin: 0; font: 600 clamp(1.25rem, 5cqi, 1.75rem) / 1.25 var(--font-heading); text-wrap: balance; }
p { max-inline-size: 48ch; margin: 0; }`,
        },
        corner: {
          doc: 'Small, in the lower corner, until somebody closes it.',
          template: `<div class="corner" role="status">
  <strong>${title}</strong>
  <p>${words}</p>
  ${way('dsButton size="small"')}
  @if (options().canClose) {
    ${close}
  }
</div>`,
          styles: `.corner { position: fixed; inset-block-end: calc(var(--space) * 4); inset-inline-end: calc(var(--space) * 4); z-index: 2; inline-size: min(22rem, 100vw - 2rem); padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--shadow); }
p { margin: var(--space) 0 calc(var(--space) * 3); }
strong { display: block; padding-inline-end: calc(var(--space) * 10); }
.corner > button { position: absolute; inset-block-start: calc(var(--space) * 1); inset-inline-end: calc(var(--space) * 1); }`,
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
    mount${at.name}({ design: 'corner' });

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('status')).toBeNull();
  });`,
        link &&
          `  it('leads on', async () => {
    mount${at.name}({ design: 'card' });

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
    const translate = say.attribute ? '' : ' | text';
    const cell = (name, row = 'check') => table.show(name, row);
    const when = table.has('day') ? cell('day') : '';
    const by = table.has('by') ? cell('by') : '';
    const small = [by, when].filter(Boolean).join(' · ');
    const [first] = say.rows.map(cells);
    const FIRST = '@let check = checks()[0];';
    return dress(at, say, feed, {
      headless: ['compact', 'seal', 'line'],
      skeleton: 'row',
      designs: {
        full: {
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
        compact: {
          doc: 'A small label for each, which explains itself on pointing at it.',
          template: `<div class="labels">
  @for (check of checks(); track check.name) {
    <ds-badge tone="success" tabindex="0" [dsTooltip]="check.text${translate}"><ds-icon name="check" [size]="14" /> ${cell('name')}</ds-badge>
  }
</div>`,
          styles:
            '.labels { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }',
        },
        seal: {
          doc: 'Round, like a stamp on a certificate.',
          template: `${FIRST}
<div class="seal">
  <ds-icon name="${icon}" [size]="36" />
  <strong>${cell('name')}</strong>
  ${when ? `<small>${when}</small>` : ''}
</div>`,
          styles: `.seal { display: grid; place-content: center; justify-items: center; gap: var(--space); inline-size: 10rem; aspect-ratio: 1; padding: calc(var(--space) * 4); border: 3px double var(--color-success); border-radius: 50%; color: var(--color-success); text-align: center; rotate: -6deg; }
strong { font-size: 0.875rem; line-height: 1.2; }`,
        },
        line: {
          doc: 'One line under a price or a title.',
          template: `${FIRST}
<p><ds-icon name="${icon}" /> <strong>${cell('name')}</strong> <span>${small || cell('text')}</span></p>`,
          styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); margin: 0; }
ds-icon { color: var(--color-success); }
span { ${MUTED} }`,
        },
        card: {
          doc: 'The most important one, explained in a box.',
          template: `${FIRST}
<div class="card">
  <ds-icon name="${icon}" [size]="44" />
  <h3>${cell('name')}</h3>
  <p>${cell('text')}</p>
  ${small ? `<small>${small}</small>` : ''}
</div>`,
          styles: `.card { display: grid; gap: calc(var(--space) * 2); max-inline-size: 26rem; ${BOX} border-block-start: 4px solid var(--color-success); }
ds-icon { color: var(--color-success); }
h3, p { margin: 0; }
h3 { font: 600 1.25rem var(--font-heading); }
small { ${MUTED} }`,
        },
      },
      tests: [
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
  const [icon] = counts.map((one) => one.icon);
  const TOTAL = `  protected readonly total = computed(() => this.counts().reduce((sum, { count }) => sum + count, 0));`;
  const link = (looks, content) =>
    `<a ${looks} [coreMarketLink]="one.path">${content}</a>`;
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
      headless: ['compact', 'icon', 'bar'],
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
        full: {
          doc: 'A box for each, with its number large.',
          template: `<div class="boxes">
  @for (one of counts(); track one.name) {
    ${link('', `<ds-icon [name]="one.icon" /> <strong>{{ one.count | number }}</strong> <span>{{ one.name | text }}</span>`)}
  }
</div>`,
          styles: `.boxes { ${boxes('9rem')} }
a { display: grid; ${BOX} color: inherit; text-decoration: none; }
strong { font: 600 2rem / 1.2 var(--font-heading); }
span { ${MUTED} }
@media (hover: hover) { a:hover { border-color: var(--color-primary); } }`,
        },
        compact: {
          doc: 'A sign with a word, and the number on it.',
          template: `@let one = counts()[0];
${link(
  'dsButton variant="secondary" size="small"',
  `<ds-icon [name]="one.icon" /> {{ one.name | text }} <ds-notification-dot [count]="total()" [label]="'{count} waiting' | text: { count: total() }" [visible]="total() > 0" />`,
)}`,
          members: TOTAL,
        },
        icon: {
          doc: 'Only the sign, for a header.',
          template: `@let one = counts()[0];
${link(
  `dsButton variant="ghost" iconOnly [attr.aria-label]="'{name}: {count}' | text: { name: one.name | text, count: total() }"`,
  `<ds-icon [name]="one.icon" /> <ds-notification-dot [count]="total()" [label]="'{count} waiting' | text: { count: total() }" [visible]="total() > 0" />`,
)}`,
          styles:
            'a { position: relative; }\nds-notification-dot { position: absolute; inset-block-start: 2px; inset-inline-end: 2px; }',
          members: TOTAL,
        },
        bar: {
          doc: 'All of them beside each other, along the bottom edge.',
          template: `<nav [attr.aria-label]="options().title | text">
  @for (one of counts(); track one.name) {
    ${link('', `<ds-icon [name]="one.icon" /> {{ one.name | text }} <b>{{ one.count | number }}</b>`)}
  }
</nav>`,
          styles: `:host { position: sticky; inset-block-end: 0; z-index: 1; display: block; }
nav { display: flex; justify-content: space-around; gap: calc(var(--space) * 2); padding: calc(var(--space) * 2); border-block-start: 1px solid var(--color-border); background: var(--color-surface); }
a { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: var(--space); min-block-size: 44px; color: inherit; font-size: 0.875rem; text-decoration: none; }
b { min-inline-size: 1.5rem; padding-inline: var(--space); border-radius: 99px; background: var(--color-primary); color: var(--color-on-primary); text-align: center; }`,
        },
        list: {
          doc: 'One line each, with the number at the end.',
          template: `<ul>
  @for (one of counts(); track one.name) {
    <li>${link('', `<ds-icon [name]="one.icon" /> <span>{{ one.name | text }}</span> <strong>{{ one.count | number }}</strong> <ds-icon name="chevron-right" />`)}</li>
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
        `  it('adds them up where there is room for one number', async () => {
    mount${at.name}({ design: 'icon' });

    expect(await screen.findByRole('link', { name: '${counts[0].label}: ${total}' })).toBeInstanceOf(HTMLElement);
  });`,
      ],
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
  const { variable, typeName, plural } = namesOf(entity);
  const id = `${variable}Id`;
  const domain = domainOf(at.domain);
  const call = domain.main === entity ? 'one' : variable;
  const [first, ...others] = say.expected;
  const last = others.at(-1) ?? first;
  const before = say.expected.at(-2);
  const linkTo = (looks, content) =>
    `<a ${looks} [coreMarketLink]="step.path">${content}</a>`;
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
        full: {
          doc: 'All steps, with the ones in the middle folded when there are many.',
          template: `<ds-breadcrumb [label]="options().title | text" [moreLabel]="'Show the steps in between' | text" [items]="items()" />`,
          members: `  protected readonly items = computed((): BreadcrumbItem[] =>
    this.steps().map(({ label, path }, index, all) => (index === all.length - 1 ? { label } : { label, link: marketUrl(this.market(), path) })),
  );`,
        },
        compact: {
          doc: 'Small, with only a line between the steps.',
          template: `<nav [attr.aria-label]="options().title | text">
  @for (step of steps(); track step.path) {
    @if ($last) {
      <span aria-current="page">{{ step.label | text }}</span>
    } @else {
      ${linkTo('dsLink look="quiet"', '{{ step.label | text }}')}
    }
  }
</nav>`,
          styles: `nav { display: flex; flex-wrap: wrap; font-size: 0.8125rem; }
nav > :not(:last-child)::after { content: '/'; margin-inline: calc(var(--space) * 2); ${MUTED} }
span { ${MUTED} }`,
        },
        chips: {
          doc: 'A chip for each step, easy to hit with a thumb.',
          template: `<nav [attr.aria-label]="options().title | text">
  @for (step of steps(); track step.path) {
    ${linkTo('dsButton size="small" [variant]="$last ? \'primary\' : \'secondary\'" [attr.aria-current]="$last ? \'page\' : null"', '{{ step.label | text }}')}
  }
</nav>`,
          styles:
            'nav { display: flex; gap: calc(var(--space) * 2); overflow-x: auto; }\na { flex: none; }',
        },
        'back link': {
          doc: 'Only the step before this one.',
          template: `@if (steps().at(-2); as step) {
  ${linkTo('dsLink look="standalone"', `<ds-icon name="arrow-left" /> {{ 'Back to {name}' | text: { name: step.label | text } }}`)}
}`,
          styles:
            'a { display: inline-flex; align-items: center; gap: calc(var(--space) * 2); min-block-size: 44px; }',
        },
        menu: {
          doc: 'Where you are, and the way up in a menu.',
          template: `<ds-dropdown [label]="steps().at(-1)?.label ?? '' | text">
  @for (step of steps().slice(0, -1); track step.path) {
    ${linkTo('dsMenuItem', '{{ step.label | text }}')}
  }
</ds-dropdown>`,
        },
      },
      mount: {
        context: `{ ${id}: 'demo:1' }`,
        seed: seedOf(at, `{ ${plural}: [${variable}] }`),
        repository: `${typeName}RepositoryFake`,
        fixtures: `const ${variable} = ${variable}Mother.build({ id: 'demo:1', ${say.with} });`,
      },
      proof: undefined,
      tests: [
        `  it('leads up from where somebody is', async () => {
    mount${at.name}({ design: 'compact' });

    expect(await screen.findByRole('link', { name: ${quote(before)} })).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(${quote(last)}).getAttribute('aria-current')).toBe('page');
  });`,
        `  it('goes one step back', async () => {
    mount${at.name}({ design: 'back-link' });

    expect(await screen.findByRole('link', { name: ${quote(`Back to ${before}`)} })).toBeInstanceOf(HTMLElement);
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
 */
export const progress = family((at, say) => {
  const entity = entityOf(say.entity);
  const { variable, plural, typeName, propertyName } = namesOf(entity);
  const base = several(at, say.entity, {
    request: `{ ${[`sort: '${say.sort ?? entity.sort}'`, say.filters && `filters: { ${say.filters} }`, 'pageSize: 1'].filter(Boolean).join(', ')} }`,
    empty: say.empty,
    seed: `{ ${plural}: [${variable}] }`,
    fixtures: `const ${variable} = ${variable}Mother.build({ id: 'demo:1', status: '${say.status}'${say.with ? `, ${say.with}` : ''} });`,
  });
  const constant = optionsConstant(entity);
  const path =
    say.path ??
    (detailPathFor(domainOf(at.domain), entity)
      ? `${detailPathFor(domainOf(at.domain), entity)}/`
      : undefined);
  const link = (looks) =>
    path
      ? `<a ${looks} [coreMarketLink]="'${path}'${path.endsWith('/') ? ' + one().id' : ''}">{{ '${say.linkLabel ?? 'See everything'}' | text }}</a>`
      : '';
  const name = `{{ one() | ${propertyName}Title }}`;
  const label = `<entity-${entity.name}-label [${propertyName}]="one()" />`;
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
      headless: ['compact', 'one line'],
      skeleton: 'card',
      inputs: [
        { name: 'one', type: typeName, value: `${plural}.value().items[0]` },
      ],
      designs: {
        full: {
          doc: 'Every state on its way, when it got there, and what happens next.',
          template: `<div class="head"><strong>${name}</strong> ${link('dsLink')}</div>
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
        compact: {
          doc: 'What it is and where it stands.',
          template: `<div class="line"><strong>${name}</strong> ${label}</div>
${link('dsLink look="quiet"')}`,
          styles: `.line { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }`,
        },
        card: {
          doc: 'A box with its state on top, for a dashboard.',
          template: `<ds-card variant="raised">
  ${label}
  <h3>${name}</h3>
  ${hint}
  ${say.note ? `<p class="note">${say.note}</p>` : ''}
  ${link('dsButton variant="secondary" size="small"')}
</ds-card>`,
          styles: `:host { display: block; max-inline-size: 26rem; }
h3 { margin: calc(var(--space) * 2) 0; font: 600 1.25rem var(--font-heading); }
p { margin: 0 0 calc(var(--space) * 3); }
.note { ${MUTED} }`,
          before: NEXT,
          members: NEXT_MEMBER,
        },
        way: {
          doc: 'Only the way, as a bar that fills up.',
          template: `<div class="line"><strong>${name}</strong> ${label}</div>
<ds-progress [label]="options().title | text" [value]="place()" [max]="way.length" [valueText]="'Step {number} of {count}' | text: { number: place(), count: way.length }" />
<small>{{ 'Step {number} of {count}' | text: { number: place(), count: way.length } }}</small>`,
          styles: `.line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 2); }
small { ${MUTED} }`,
          members: `${WAY.split('\n').slice(1).join('\n')}
  protected readonly place = computed(() => this.way.indexOf(this.one().status) + 1);`,
        },
        'one line': {
          doc: 'A strip across the page, for as long as it is on its way.',
          template: `<div class="strip">${label} <span>${name}</span> ${link('dsLink')}</div>`,
          styles: `.strip { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: calc(var(--space) * 3); padding: calc(var(--space) * 2) calc(var(--space) * 4); background: color-mix(in srgb, var(--color-primary) 10%, var(--color-surface)); }`,
        },
      },
      proof: `${propertyName}Title(${variable})`,
      tests: [
        `  it('says how far it is', async () => {
    mount${at.name}({ design: 'way' });

    expect(await screen.findByText('Step ${way.indexOf(say.status) + 1} of ${way.length}')).toBeInstanceOf(HTMLElement);
  });`,
        next[say.status] &&
          `  it('says what happens next', async () => {
    mount${at.name}();

    expect(await screen.findByText(${quote(next[say.status])})).toBeInstanceOf(HTMLElement);
  });`,
        `  it.each(['compact', 'card', 'one-line'])('names its state as “%s”', async (design) => {
    mount${at.name}({ design });

    expect(await screen.findByText(${quote(status.label)})).toBeInstanceOf(HTMLElement);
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
    fixtures: `const ${variable} = ${variable}Mother.build({ id: 'demo:1'${say.with ? `, ${say.with}` : ''} });`,
  });
  const path = say.path
    ? `'${say.path}'`
    : `'${detailPathFor(domainOf(at.domain), entity)}/' + one().id`;
  const name = `{{ one() | ${propertyName}Title }}`;
  const go = (looks) =>
    `<a ${looks} [coreMarketLink]="${path}">{{ options().link | text }}</a>`;
  const { small, words, mark } = say;
  const picture = (ratio) =>
    say.picture
      ? `<ds-image class="picture" ratio="${ratio}" [src]="${say.picture}" alt="" />`
      : `<span class="picture mark"><ds-icon name="${entity.icon}" [size]="40" /></span>`;
  const MARK = `.mark { display: grid; place-content: center; min-block-size: 5rem; background: color-mix(in srgb, var(--color-primary) 12%, transparent); color: var(--color-primary); }`;
  return dress(
    at,
    say,
    { base: { ...base, inputs: [] } },
    {
      headless: ['full', 'banner', 'one line'],
      skeleton: 'card',
      options: [text('link', 'Text of the link', say.linkLabel)],
      inputs: [
        { name: 'one', type: typeName, value: `${plural}.value().items[0]` },
      ],
      designs: {
        full: {
          doc: 'Picture and words beside each other, with a lot of room.',
          template: `<div class="wide">
  ${picture('4 / 3')}
  <div class="words">
    <p class="over">{{ options().title | text }}</p>
    <h2>${name}</h2>
    ${words ? `<p>${words}</p>` : ''}
    ${small ? `<p class="small">${small}</p>` : ''}
    ${go('dsButton size="large"')}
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
        compact: {
          doc: 'A small picture beside its name.',
          template: `<div class="row">
  ${picture('1')}
  <div>
    <strong>${name}</strong>
    ${small ? `<small>${small}</small>` : ''}
    ${go('dsLink')}
  </div>
</div>`,
          styles: `.row { display: grid; grid-template-columns: 5rem 1fr; gap: calc(var(--space) * 3); align-items: center; }
.row > div { display: grid; justify-items: start; }
.picture { overflow: hidden; border-radius: var(--radius); }
${MARK}
small { ${MUTED} }`,
        },
        card: {
          doc: 'A card with its picture on top.',
          template: `<ds-card variant="raised">
  <div slot="media">${picture('16 / 9')}</div>
  <h3>${name}</h3>
  ${words ? `<p>${words}</p>` : ''}
  ${small ? `<p class="small">${small}</p>` : ''}
  ${go('dsButton variant="secondary"')}
</ds-card>`,
          styles: `:host { display: block; max-inline-size: 26rem; }
h3 { margin: 0 0 calc(var(--space) * 2); font: 600 1.25rem var(--font-heading); }
p { margin: 0 0 calc(var(--space) * 3); }
${MARK}
.small { ${MUTED} }`,
        },
        banner: {
          doc: 'The words on top of the picture, across the whole width.',
          template: `<div class="banner">
  ${picture('21 / 9')}
  <div class="words">
    <h2>${name}</h2>
    ${words ? `<p>${words}</p>` : ''}
    ${go('dsButton')}
  </div>
</div>`,
          styles: `.banner { display: grid; overflow: hidden; border-radius: var(--radius); }
.banner > * { grid-area: 1 / 1; }
.picture { block-size: 100%; min-block-size: 16rem; }
${MARK}
.words { z-index: 1; align-self: end; padding: calc(var(--space) * 6); background: linear-gradient(transparent, color-mix(in srgb, var(--color-text) 80%, transparent)); color: var(--color-background); }
h2 { margin: 0; font: 700 clamp(1.25rem, 5cqi, 2rem) / 1.2 var(--font-heading); }
p { max-inline-size: 55ch; margin: calc(var(--space) * 2) 0 calc(var(--space) * 4); }`,
        },
        'one line': {
          doc: 'A line of text with a link, between two paragraphs.',
          template: `<p><b>{{ options().title | text }}</b> <span>${name}</span> ${go('dsLink')}</p>`,
          styles: `p { display: flex; flex-wrap: wrap; align-items: baseline; gap: calc(var(--space) * 1) calc(var(--space) * 3); margin: 0; padding-block: calc(var(--space) * 3); border-block: 1px solid var(--color-border); }`,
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
