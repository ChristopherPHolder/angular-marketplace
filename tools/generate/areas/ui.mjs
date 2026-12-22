/** `<area>/<domain>/ui`: the small parts its pages and widgets share. */
import { pascal } from '../names.mjs';
import { component, library, spec } from './code.mjs';
import { domainOf } from './domain.mjs';
import { blockUiParts, sharedBlockParts } from './families/block-ui.mjs';
import { nameMany } from './stores.mjs';
import { titleOf } from './titles.mjs';
import { FINAL, VERBS } from './topics.mjs';

/** Where a status leads away from how things usually go. */
const ASIDE = [
  'returned',
  'archived',
  'hidden',
  'blocked',
  'partly-refunded',
  'disputed',
  'failed',
  'closed',
  'refunded',
  'cancelled',
  'away',
  'off',
  'expired',
  'rejected',
  'declined',
  'withdrawn',
  'missed',
  'dismissed',
  'paused',
  'escalated',
  'maintenance',
  'read',
];

/** The names of the parts, as pages and widgets use them. */
export function partsOf(domain) {
  const { typeName, main, verbs, pages } = domain;
  if (!main) return {};
  const links = linksOf(pages);
  const hasSteps = verbs.length > 0;
  const path = happyPath(main);
  return {
    filter: `${typeName}Filter`,
    steps: hasSteps ? `${typeName}NextSteps` : undefined,
    links: !hasSteps && links.length > 1 ? `${typeName}Links` : undefined,
    progress:
      !domain.isOnShow && path.length > 2 ? `${typeName}Progress` : undefined,
    digest:
      domain.isOnShow || (!hasSteps && links.length < 2) || path.length <= 2
        ? `${typeName}Digest`
        : undefined,
  };
}

const linksOf = (pages) => pages.filter(({ needsId }) => !needsId);

/** The statuses one usually goes through, from the first to the last. */
export function happyPath({ statuses }) {
  const path = [];
  let next = statuses[0];
  while (next && !path.includes(next)) {
    path.push(next);
    const following = (next.next ?? []).find((value) => !ASIDE.includes(value));
    next = statuses.find(({ value }) => value === following);
  }
  return path;
}

export function uiFiles(at) {
  if (at.domain === 'blocks/parts') {
    return library({
      plan: at.plan,
      path: at.path,
      prefix: at.prefix,
      parts: sharedBlockParts(),
      testing: ['core/configuration/testing'],
    });
  }
  const domain = domainOf(at.domain);
  const parts =
    domain.areaName === 'blocks'
      ? blockUiParts(domain)
      : domain.main
        ? entityParts(domain, at)
        : plainParts(domain, at);
  return library({
    plan: at.plan,
    path: at.path,
    prefix: at.prefix,
    parts,
    testing: [
      'core/catalog/testing',
      'core/configuration/testing',
      ...domain.entities.map(({ name }) => `entities/${name}/testing`),
    ],
  });
}

function entityParts(domain, at) {
  const { typeName, main, verbs, pages } = domain;
  const names = partsOf(domain);
  const { typeName: Type, variable, statuses, propertyName } = main;
  const parts = [];
  const tests = [];
  const choice =
    main.fields.find(({ kind, system }) => kind === 'choice' && !system) ??
    main.fields.find(({ kind }) => kind === 'choice');
  const options = statuses.length
    ? {
        constant: `${main.name.replaceAll('-', '_').toUpperCase()}_STATUSES`,
        type: `${Type}Status`,
        list: statuses,
        label: 'Status',
      }
    : {
        constant: `${main.name.replaceAll('-', '_').toUpperCase()}_${choice.name.replace(/([A-Z])/g, '_$1').toUpperCase()}_OPTIONS`,
        type: `${Type}${pascal(choice.name.replace(/([A-Z])/g, '-$1'))}`,
        list: choice.options,
        label: choice.label,
      };
  parts.push(
    component({
      name: names.filter,
      doc: `Narrows a list of ${nameMany(main)} down to one ${options.label.toLowerCase()}. An empty text means all of them.`,
      template: `<ds-segmented-control [label]="'${options.label}' | text" [(value)]="value">
  <ds-segmented-option value="">{{ 'All' | text }}</ds-segmented-option>
  @for (option of options; track option.value) {
    <ds-segmented-option [value]="option.value">{{ option.label | text }}</ds-segmented-option>
  }
</ds-segmented-control>`,
      styles:
        ':host { display: block; max-inline-size: 100%; overflow-x: auto; scrollbar-width: thin; }',
      members: `  readonly value = model('');

  protected readonly options = ${options.constant};`,
    }),
  );
  const [, second = options.list[0]] = options.list;
  tests.push([
    names.filter,
    `it('narrows down to one, and back to all', async () => {
    const valueChange = mount${names.filter}();

    await userEvent.click(await screen.findByRole('radio', { name: '${second.label}' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['${second.value}'], ['']]);
  });`,
    `function mount${names.filter}() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(${names.filter}, { bindings: [outputBinding('valueChange', valueChange)] });
    return valueChange;
  }`,
  ]);

  if (names.steps) {
    const regretted = verbs.filter((status) => FINAL.includes(status));
    const harmless = verbs.find((one) => !regretted.includes(one)) ?? verbs[0];
    const [other] = regretted;
    parts.push(
      component({
        name: names.steps,
        doc: `The buttons for what can be done next with ${nameMany(main)}${regretted.length ? '. What people may regret asks twice' : ''}.`,
        before: `const STEPS: readonly NextStep<${Type}Status>[] = [
  ${verbs.map((status) => `{ value: '${status}', label: '${VERBS[status]}'${FINAL.includes(status) ? ', isFinal: true' : ''} }`).join(',\n  ')},
];`,
        template: `<core-next-steps [steps]="steps()" [busy]="busy()" (chosen)="chosen.emit($event)" />`,
        members: `  /** What the store says is possible now. */
  readonly statuses = input.required<readonly ${Type}Status[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<${Type}Status>();

  protected readonly steps = computed(() => STEPS.filter(({ value }) => this.statuses().includes(value)));`,
      }),
    );
    tests.push([
      names.steps,
      `it('offers only what is possible now', async () => {
    const chosen = mount${names.steps}(['${harmless}']);

    await userEvent.click(await screen.findByRole('button'));
    ${regretted.includes(harmless) ? `await userEvent.click(await screen.findByRole('button', { name: 'Yes, go on' }));\n` : ''}
    expect(chosen).toHaveBeenCalledExactlyOnceWith('${harmless}');
  });${
    other
      ? `

  it('asks before something people may regret', async () => {
    const chosen = mount${names.steps}(['${other}']);

    await userEvent.click(await screen.findByRole('button', { name: '${VERBS[other]}' }));
    await userEvent.click(await screen.findByRole('button', { name: 'No, leave it' }));

    expect(chosen).not.toHaveBeenCalled();
  });`
      : ''
  }`,
      `function mount${names.steps}(statuses: readonly ${Type}Status[]) {
    const chosen = vi.fn<(status: ${Type}Status) => void>();
    TestBed.createComponent(${names.steps}, {
      bindings: [inputBinding('statuses', () => statuses), outputBinding('chosen', chosen)],
    });
    return chosen;
  }`,
    ]);
  }
  if (names.links) {
    const links = linksOf(pages);
    parts.push(
      component({
        name: names.links,
        doc: `The other pages about ${nameMany(main)}, for the side of a page.`,
        before: `const PAGES = [
  ${links.map((page) => `{ path: '${page.path}', label: ${JSON.stringify(titleOf(page))}, hint: ${JSON.stringify(page.intro)} }`).join(',\n  ')},
] as const;`,
        template: `<nav [attr.aria-label]="'More about this' | text">
  <ul>
    @for (page of pages(); track page.path) {
      <li>
        <a [coreMarketLink]="page.path">{{ page.label | text }}</a>
        <span>{{ page.hint | text }}</span>
      </li>
    }
  </ul>
</nav>`,
        styles: `ul { display: grid; gap: calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }
li { display: grid; gap: var(--space); }
a { color: var(--color-text); font-weight: 600; }
span { color: var(--color-text-muted); font-size: 0.875rem; }`,
        members: `  /** The page this is on, which needs no link to itself. */
  readonly current = input('');

  protected readonly pages = computed(() => PAGES.filter(({ path }) => path !== this.current()));`,
      }),
    );
    tests.push([
      names.links,
      `it('leads to the other pages, not to this one', async () => {
    mount${names.links}('${links[0].path}');

    expect(await screen.findByRole('link', { name: '${titleOf(links[1])}' })).toHaveProperty('pathname', '/wheels/${links[1].path}');
    expect(screen.queryByRole('link', { name: '${titleOf(links[0])}' })).toBeNull();
  });`,
      `function mount${names.links}(current: string) {
    TestBed.configureTestingModule({ providers: [provideMarket({ market: 'wheels' }), provideRouter([])] });
    TestBed.createComponent(${names.links}, { bindings: [inputBinding('current', () => current)] });
  }`,
    ]);
  }
  if (names.progress) {
    const path = happyPath(main);
    const aside = statuses.find((one) => !path.includes(one));
    parts.push(
      component({
        name: names.progress,
        doc: `How far one is on its usual way from “${path[0].label}” to “${path.at(-1).label}”.`,
        before: `const WAY: readonly ${Type}Status[] = [${path.map(({ value }) => `'${value}'`).join(', ')}];`,
        template: `<core-status-way [status]="status()" [statuses]="statuses" [way]="way" />`,
        members: `  readonly status = input.required<${Type}Status>();

  protected readonly statuses = ${options.constant};
  protected readonly way = WAY;`,
      }),
    );
    tests.push([
      names.progress,
      `it('shows the whole way with where it is now', async () => {
    mount${names.progress}('${path[1].value}');

    ${path
      .map(
        ({ label }) =>
          `expect(await screen.findByText('${label}')).toBeInstanceOf(HTMLElement);`,
      )
      .slice(0, 3)
      .join('\n    ')}
    expect(screen.getAllByRole('listitem')).toHaveLength(${path.length});
  });${
    aside
      ? `

  it('says only what happened when it left the usual way', async () => {
    mount${names.progress}('${aside.value}');

    expect(await screen.findByText('${aside.label}')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('${path[1].label}')).toBeNull();
  });`
      : ''
  }`,
      `function mount${names.progress}(status: ${Type}Status) {
    TestBed.createComponent(${names.progress}, { bindings: [inputBinding('status', () => status)] });
  }`,
    ]);
  }
  if (names.digest) {
    const title = `${main.propertyName}Title`;
    parts.push(
      component({
        name: names.digest,
        doc: `How many ${nameMany(main)} there are, and which came last. Fits in a corner.`,
        template: `<p class="total">
  <strong>{{ total() | number }}</strong>
  {{ '${nameMany(main).replaceAll("'", "\\'")}' | text }}
</p>
@if (newest().length) {
  <ul>
    @for (${variable} of newest(); track ${variable}.id) {
      <li>{{ ${variable} | ${propertyName}Title }}</li>
    }
  </ul>
}`,
        styles: `.total { margin: 0; color: var(--color-text-muted); }
strong { display: block; color: var(--color-text); font-family: var(--font-heading); font-size: 2rem; line-height: 1.1; }
ul { display: grid; gap: var(--space); margin: calc(var(--space) * 3) 0 0; padding: 0; list-style: none; font-size: 0.875rem; }
li { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }`,
        members: `  readonly total = input.required<number>();
  readonly newest = input<readonly ${Type}[]>([]);`,
      }),
    );
    tests.push([
      names.digest,
      `it('counts all, and names the last ones', async () => {
    const newest = ${propertyName}Mother.list(2);
    mount${names.digest}(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(newest.map(${title}));
  });`,
      `function mount${names.digest}(total: number, newest: readonly ${Type}[]) {
    TestBed.createComponent(${names.digest}, {
      bindings: [inputBinding('total', () => total), inputBinding('newest', () => newest)],
    });
  }`,
    ]);
  }
  return [
    ...parts,
    ...tests.map(([name, body, mount]) =>
      spec(name, `describe(${name}, () => {\n  ${body}\n\n  ${mount}\n});\n`),
    ),
  ];
}

/** For domains about nothing that is kept: what they show is made of these. */
function plainParts(domain) {
  const { typeName } = domain;
  return [
    ...figuresParts(typeName),
    ...choiceParts(typeName),
    ...noteParts(typeName),
  ];
}

const figuresParts = (typeName) => [
  component({
    name: `${typeName}Figures`,
    doc: 'Amounts below each other, with the last one as their sum.',
    before: `export interface ${typeName}Figure {
  readonly label: string;
  /** Ready to read, such as \`€12.50\`. */
  readonly value: string;
}`,
    template: `<dl>
  @for (figure of figures(); track figure.label) {
    <div [class.sum]="$last && hasSum()">
      <dt>{{ figure.label | text }}</dt>
      <dd>{{ figure.value }}</dd>
    </div>
  }
</dl>`,
    styles: `dl { display: grid; gap: calc(var(--space) * 2); margin: 0; }
div { display: flex; justify-content: space-between; gap: calc(var(--space) * 4); }
dt { color: var(--color-text-muted); }
dd { margin: 0; font-variant-numeric: tabular-nums; }
.sum { padding-block-start: calc(var(--space) * 2); border-block-start: 1px solid var(--color-border); font-weight: 600; }`,
    members: `  readonly figures = input.required<readonly ${typeName}Figure[]>();
  /** Whether the last one adds up the others. */
  readonly hasSum = input(false, { transform: booleanAttribute });`,
  }),
  spec(
    `${typeName}Figures`,
    `describe(${typeName}Figures, () => {
  it('sets the sum apart from what it adds up', async () => {
    TestBed.createComponent(${typeName}Figures, {
      bindings: [
        inputBinding('figures', () => [
          { label: 'Price', value: '€10' },
          { label: 'Together', value: '€12' },
        ]),
        inputBinding('hasSum', () => true),
      ],
    });

    expect((await screen.findByText('Together')).parentElement?.className).toBe('sum');
    expect(screen.getByText('Price').parentElement?.className).toBe('');
  });
});
`,
  ),
];

const choiceParts = (typeName) => [
  component({
    name: `${typeName}ChoiceList`,
    doc: 'A few answers to pick one from, as buttons that stay pressed.',
    template: `<div role="group" [attr.aria-label]="label()">
  @for (option of options(); track option) {
    <button type="button" [attr.aria-pressed]="option === value()" (click)="value.set(option)">
      {{ option | text }}
    </button>
  }
</div>`,
    styles: `div { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
button { min-block-size: 2.5rem; padding-inline: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: inherit; font: inherit; cursor: pointer; }
[aria-pressed='true'] { border-color: var(--color-primary); box-shadow: inset 0 0 0 1px var(--color-primary); }
@media (pointer: coarse) { button { min-block-size: 44px; } }`,
    members: `  readonly label = input.required<string>();
  readonly options = input.required<readonly string[]>();
  readonly value = model('');`,
  }),
  spec(
    `${typeName}ChoiceList`,
    `describe(${typeName}ChoiceList, () => {
  it('keeps the chosen one pressed', async () => {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(${typeName}ChoiceList, {
      bindings: [
        inputBinding('label', () => 'Size'),
        inputBinding('options', () => ['Small', 'Large']),
        outputBinding('valueChange', valueChange),
      ],
    });

    await userEvent.click(await screen.findByRole('button', { name: 'Large' }));

    expect(valueChange).toHaveBeenCalledExactlyOnceWith('Large');
    await expect.poll(() => screen.getByRole('button', { pressed: true }).textContent?.trim()).toBe('Large');
  });
});
`,
  ),
];

const noteParts = (typeName) => [
  component({
    name: `${typeName}Note`,
    doc: 'Small print that says where a number or an answer comes from.',
    template: `<ds-icon name="info" [size]="16" />
<p>
  {{ text() | text }}
  @if (moreLink(); as link) {
    <a [coreMarketLink]="link">{{ 'Read more' | text }}</a>
  }
</p>`,
    styles: `:host { display: flex; gap: calc(var(--space) * 2); color: var(--color-text-muted); font-size: 0.875rem; }
p { margin: 0; }`,
    members: `  readonly text = input.required<string>();
  /** A page in this market that explains it. */
  readonly moreLink = input('');`,
  }),
  spec(
    `${typeName}Note`,
    `describe(${typeName}Note, () => {
  it('leads to more only when there is more', async () => {
    mountNote('');
    expect(await screen.findByText('Made up for this demo.')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('stays in the market when it leads somewhere', async () => {
    mountNote('communication/help');

    expect(await screen.findByRole('link', { name: 'Read more' })).toHaveProperty('pathname', '/wheels/communication/help');
  });

  function mountNote(moreLink: string) {
    TestBed.configureTestingModule({ providers: [provideMarket({ market: 'wheels' }), provideRouter([])] });
    TestBed.createComponent(${typeName}Note, {
      bindings: [inputBinding('text', () => 'Made up for this demo.'), inputBinding('moreLink', () => moreLink)],
    });
  }
});
`,
  ),
];
