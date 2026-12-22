/** Pages about one thing, whose id is in the address. */
import { entityOf } from './about.mjs';
import { permissionFor, pascal } from '../names.mjs';
import { detailPathFor } from './domain.mjs';
import { needsApi, tag } from './page-list.mjs';
import { component, framed, isPrivate, ID_FROM_ADDRESS, spec, titleOf } from './pages.mjs';
import { many, nameMany, nameOne } from './stores.mjs';
import { VERBS } from './topics.mjs';
import { kebabOf } from './page-list.mjs';
import { partsOf } from './ui.mjs';

/** What each action is called on a button, and what it needs to know. */
const ACTIONS = {
  'bag.add': ['Add to bag', 'bag', 'listing'],
  'saved.toggle': ['Save it for later', 'heart', 'listing'],
  'compare.add': ['Compare', 'copy', 'listing'],
  'offer.start': ['Make an offer', 'tag', 'listing'],
  'message.start': ['Write a message', 'message', 'any'],
  'report.start': ['Report it', 'flag', 'any'],
  'review.write': ['Write a review', 'star', 'any'],
  'boost.start': ['Boost it', 'sparkles', 'listing'],
  'insurance.quote': ['Insure it', 'shield', 'any'],
  'transport.quote': ['Have it delivered', 'truck', 'any'],
  'identity.confirm': ['Confirm it is you', 'lock', 'any'],
  'checkout.start': ['Go to checkout', 'credit-card', 'any'],
  'valuation.start': ['See what it is worth', 'chart', 'listing'],
};

export function detailParts({ domain, page }) {
  const entity = page.entity ? entityOf(page.entity) : domain.main;
  const isMain = entity === domain.main;
  const actions = domain.runs.filter((name) => ACTIONS[name]).map((name) => ({ name, label: ACTIONS[name][0], icon: ACTIONS[name][1] }));
  const related = isMain ? domain.others.find(({ name }) => name === 'listing') ?? entity : entity;
  const at = {
    domain, page, entity, isMain, actions, related,
    name: page.className,
    steps: isMain && domain.verbs.length ? partsOf(domain).steps : undefined,
    progress: isMain ? partsOf(domain).progress : undefined,
    long: entity.fields.filter(({ kind }) => kind === 'long-text'),
    dates: entity.fields.filter(({ kind }) => kind === 'date'),
    relatedLink: detailPathFor(domain, related),
  };
  at.prefix = tag(at);
  return [
    pagePart(at), headerPart(at), summaryPart(at), storyPart(at), relatedPart(at), historyPart(at),
    menuPart(at), skeletonPart(at), specPart(at),
  ];
}

function pagePart({ domain, page, entity, isMain, name, prefix, steps, related }) {
  const { typeName: Type, variable, contextKey } = entity;
  const permission = domain.access === 'permission' ? permissionFor(domain.areaName, domain.name, 'manage') : undefined;
  const call = isMain ? `this.store.one(this.id)` : `this.store.${variable}(this.id)`;
  const field = entity.fields.find(({ kind }) => kind === 'long-text');
  const relatedCall = related === domain.main ? 'list' : many(related);
  const picture = entity.fields.find(({ kind }) => kind === 'picture' || kind === 'pictures');
  return component({
    name,
    doc: `${titleOf(page)}: ${page.intro}`,
    template: framed(
      page,
      `@if (${variable}.hasValue()) {
  @if (${variable}.value(); as shown) {
    <${prefix}-header [${variable}]="shown">
      ${steps ? `<${domain.areaName}-${kebabOf(steps)} [statuses]="steps()" [busy]="busy()" (chosen)="move($event)" />` : ''}
      <${prefix}-actions-menu [${variable}]="shown" />
    </${prefix}-header>
    ${steps ? `@if (problem()) {
      <ds-alert tone="danger">{{ 'That didn’t work. Load the page again, and have another look.' | text }}</ds-alert>
    }` : ''}
    <div class="columns">
      <div>
        <${prefix}-main-section [${variable}]="shown" />
        <${prefix}-history [${variable}]="shown" />
      </div>
      <aside>
        <${prefix}-summary [${variable}]="shown" />
      </aside>
    </div>
    <${prefix}-related-section [items]="others()" />
  }
} @else if (${variable}.error()) {
  @if (isGone()) {
    <ds-empty-state icon="${entity.icon}" [heading]="'This isn’t here any more' | text">
      <p>{{ 'It may have been removed, or the address has a mistake in it.' | text }}</p>
    </ds-empty-state>
  } @else {
    <core-error-message message="We couldn’t load this page" (retry)="${variable}.reload()" />
  }
} @else {
  <${prefix}-skeleton />
}`,
      `{ ${contextKey}: id() }`,
    ),
    styles: `.columns { display: grid; gap: calc(var(--space) * 8); margin-block: calc(var(--space) * 6); }
.columns > div { display: grid; align-content: start; gap: calc(var(--space) * 8); min-inline-size: 0; }
@media (width >= 60rem) { .columns { grid-template-columns: minmax(0, 1fr) 22rem; } aside { position: sticky; inset-block-start: calc(var(--space) * 4); align-self: start; } }`,
    members: `  private readonly store = inject(${domain.storeName});
  private readonly seo = inject(Seo);
${permission && steps ? '  private readonly permissions = inject(Permissions);' : ''}

  ${ID_FROM_ADDRESS}

  protected readonly ${variable} = ${call};
  protected readonly isGone = computed(() => {
    const error = this.${variable}.error();
    return error instanceof ApiError && error.status === 404;
  });
  private readonly around = this.store.${relatedCall}(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    (this.around.hasValue() ? this.around.value()?.items ?? [] : [])${related === entity ? '.filter(({ id }) => id !== this.id())' : ''}.slice(0, 4),
  );
${
  steps
    ? `  protected readonly steps = computed(() => {
    const ${variable} = this.${variable}.value();
    return ${variable}${permission ? ` && this.permissions.can('${permission}')` : ''} ? this.store.steps(${variable}) : [];
  });
  protected readonly busy = signal(false);
  protected readonly problem = signal(false);`
    : ''
}

  constructor() {
    effect(() => {
      const ${variable} = this.${variable}.hasValue() ? this.${variable}.value() : undefined;
      this.seo.describe({
        title: ${variable} ? ${entity.propertyName}Title(${variable}) : ${JSON.stringify(titleOf(page))},
        description: ${field ? `${variable}?.${field.name}` : JSON.stringify(page.intro)},${picture && !isPrivate(domain) ? `\n        image: ${variable}?.${picture.name}${picture.kind === 'pictures' ? '[0]' : ''}?.src,` : ''}${isPrivate(domain) ? '\n        isPrivate: true,' : ''}
      });
    });
  }
${
  steps
    ? `
  protected async move(status: ${Type}Status): Promise<void> {
    const ${variable} = this.${variable}.value();
    if (!${variable}) return;
    this.busy.set(true);
    this.problem.set(false);
    try {
      this.${variable}.set(await this.store.move(${variable}, status));
    } catch {
      this.problem.set(true);
    } finally {
      this.busy.set(false);
    }
  }`
    : ''
}`,
  });
}

const headerPart = ({ domain, name, entity, page }) => {
  const { typeName: Type, variable, propertyName } = entity;
  const back = domain.pages.find((one) => one.kind === 'list') ?? domain.pages.find((one) => one.kind === 'overview');
  return component({
    name: `${name}Header`,
    doc: 'What it is, with what can be done about it beside it.',
    template: `${back ? `<a class="back" coreMarketLink="${back.path}">
  <ds-icon name="arrow-left" [size]="16" />
  {{ '${titleOf(back).replaceAll("'", '’')}' | text }}
</a>
` : `<p class="back">{{ '${titleOf(page).replaceAll("'", '’')}' | text }}</p>
`}<div class="top">
  <entity-${entity.name}-header [${propertyName}]="${variable}()" />
  <div class="actions"><ng-content /></div>
</div>`,
    styles: `.back { display: inline-flex; align-items: center; gap: calc(var(--space) * 2); margin: 0 0 calc(var(--space) * 4); color: var(--color-text-muted); font-size: 0.875rem; }
.top, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); }
.top { justify-content: space-between; }`,
    members: `  readonly ${variable} = input.required<${Type}>();`,
  });
};

const summaryPart = ({ name, entity }) =>
  component({
    name: `${name}Summary`,
    doc: 'The facts, beside the page or below it where there is little room.',
    template: `<ds-card>
  <h2>{{ 'At a glance' | text }}</h2>
  <entity-${entity.name}-summary [${entity.propertyName}]="${entity.variable}()" />
</ds-card>`,
    styles: 'h2 { margin: 0 0 calc(var(--space) * 3); font-family: var(--font-heading); font-size: 1.125rem; }',
    members: `  readonly ${entity.variable} = input.required<${entity.typeName}>();`,
  });

function storyPart({ domain, name, entity, long, progress }) {
  const { typeName: Type, variable, propertyName } = entity;
  const hasHighlight = entity.name !== 'price';
  return component({
    name: `${name}MainSection`,
    doc: `What there is to know about this ${nameOne(entity)}.`,
    template: `${progress ? `<${domain.areaName}-${kebabOf(progress)} [status]="${variable}().status" />\n` : ''}${hasHighlight ? `<entity-${entity.name}-highlight [${propertyName}]="${variable}()" />` : ''}
${long
  .map((field) =>
    field.optional
      ? `@if (${variable}().${field.name}; as ${field.name}) {
  <section>
    <h2>{{ '${field.label}' | text }}</h2>
    <p>{{ ${field.name} }}</p>
  </section>
}`
      : `<section>
  <h2>{{ '${field.label}' | text }}</h2>
  <p>{{ ${variable}().${field.name} }}</p>
</section>`,
  )
  .join('\n')}`,
    styles: `:host { display: grid; gap: calc(var(--space) * 6); }
h2 { margin: 0 0 calc(var(--space) * 2); font-family: var(--font-heading); font-size: 1.25rem; }
p { max-inline-size: 68ch; margin: 0; line-height: 1.6; white-space: pre-line; }`,
    members: `  readonly ${variable} = input.required<${Type}>();`,
  });
}

const relatedPart = ({ name, related, entity, relatedLink }) =>
  component({
    name: `${name}RelatedSection`,
    doc: related === entity ? `A few other ${nameMany(related)}. Not there when this is the only one.` : `A few ${nameMany(related)} that belong here.`,
    template: `@if (items().length) {
  <h2>{{ '${related === entity ? `More ${nameMany(related)}` : `${related.labelMany}`}' | text }}</h2>
  <ul>
    @for (${related.variable} of items(); track ${related.variable}.id) {
      <li>
        <entity-${related.name}-tile [${related.propertyName}]="${related.variable}"${relatedLink ? ` [link]="'${relatedLink}/' + ${related.variable}.id"` : ''} />
      </li>
    }
  </ul>
}`,
    styles: `h2 { margin: 0 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.25rem; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr)); gap: calc(var(--space) * 4); margin: 0; padding: 0; list-style: none; }`,
    members: `  readonly items = input.required<readonly ${related.typeName}[]>();`,
  });

const historyPart = ({ name, entity, dates }) => {
  const { typeName: Type, variable } = entity;
  const lists = dates.length
    ? dates.map((field) => `{ label: '${field.label}', at: ${variable}.${field.name} }`)
    : [];
  return component({
    name: `${name}History`,
    doc: 'When things happened, and when they will. The next one stands out.',
    template: lists.length
      ? `<h2>{{ 'What happened when' | text }}</h2>
<ds-timeline [label]="'What happened when' | text">
  @for (moment of moments(); track moment.label) {
    <ds-timeline-item [heading]="moment.label | text" [time]="moment.at | date" [dateTime]="moment.at" [state]="moment.state" />
  }
</ds-timeline>`
      : `<p>{{ 'Number {id}' | text: { id: ${variable}().id } }}</p>`,
    styles: lists.length
      ? 'h2 { margin: 0 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.25rem; }'
      : 'p { margin: 0; color: var(--color-text-muted); font-size: 0.875rem; }',
    before: lists.length
      ? `/** Everything about a ${nameOne(entity)} that has a date. */
const momentsOf = (${variable}: ${Type}): readonly { readonly label: string; readonly at: string | undefined }[] => [
  ${lists.join(',\n  ')},
];`
      : '',
    members: `  readonly ${variable} = input.required<${Type}>();
${
  lists.length
    ? `
  protected readonly moments = computed(() => {
    const now = Date.now();
    const known = momentsOf(this.${variable}())
      .flatMap(({ label, at }) => (at ? [{ label, at, isPast: Date.parse(at) <= now }] : []))
      .sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    const next = known.find(({ isPast }) => !isPast);
    return known.map((moment) => ({
      ...moment,
      state: moment.isPast ? ('done' as const) : moment === next ? ('current' as const) : ('upcoming' as const),
    }));
  });`
    : ''
}`,
  });
};

function menuPart({ name, entity, actions, steps }) {
  const { typeName: Type, variable, contextKey } = entity;
  return component({
    name: `${name}ActionsMenu`,
    doc: 'What can be done with it, the most useful first. Actions this market doesn’t have are left out.',
    before: actions.length
      ? `const ACTIONS: readonly { readonly name: string; readonly label: string; readonly icon: IconName }[] = [
  ${actions.map(({ name: action, label, icon }) => `{ name: '${action}', label: '${label}', icon: '${icon}' }`).join(',\n  ')},
];`
      : '',
    template: `${
      actions.length
        ? `@if (available()[0]; as first) {
  <button type="button" dsButton${steps ? ' variant="secondary"' : ''} (click)="run(first.name)">
    <ds-icon [name]="first.icon" />
    {{ first.label | text }}
  </button>
}
`
        : ''
    }<button type="button" dsButton variant="ghost" iconOnly interactionOpeningMenu [menu]="menu" [(open)]="isOpen" [attr.aria-label]="'More' | text">
  <ds-icon name="more" />
</button>
<div #menu class="menu" [hidden]="!isOpen()">
  <ds-menu [label]="'More' | text" (chosen)="isOpen.set(false)" (dismissed)="isOpen.set(false)">
    ${
      actions.length
        ? `@for (action of available().slice(1); track action.name) {
      <button type="button" dsMenuItem [icon]="action.icon" (click)="run(action.name)">{{ action.label | text }}</button>
    }
    `
        : ''
    }<button type="button" dsMenuItem icon="link" (click)="copyLink()">{{ 'Copy the link' | text }}</button>
    <button type="button" dsMenuItem icon="download" (click)="print()">{{ 'Print it' | text }}</button>
  </ds-menu>
</div>
<span class="said" role="status">{{ said() | text }}</span>`,
    styles: `:host { position: relative; display: flex; gap: calc(var(--space) * 2); }
.menu { position: absolute; inset-block-start: 100%; inset-inline-end: 0; z-index: 2; min-inline-size: 14rem; }
.said { position: absolute; inset-block-start: 100%; inset-inline-end: 0; font-size: 0.75rem; white-space: nowrap; }`,
    members: `  ${actions.length ? 'private readonly actions = inject(Actions);\n  ' : ''}private readonly window = inject(DOCUMENT).defaultView;

  readonly ${variable} = input.required<${Type}>();

  protected readonly isOpen = signal(false);
  protected readonly said = signal('');
${
  actions.length
    ? `  protected readonly available = computed(() => ACTIONS.filter(({ name }) => this.actions.isAvailable(name)));

  protected run(name: string): void {
    void this.actions.run({ name, params: { ${contextKey}: this.${variable}().id } });
  }
`
    : ''
}
  protected async copyLink(): Promise<void> {
    try {
      await this.window?.navigator.clipboard.writeText(this.window.location.href);
      this.said.set('Copied');
    } catch {
      this.said.set('This browser won’t let us copy it');
    }
  }

  protected print(): void {
    this.window?.print();
  }`,
  });
}

const skeletonPart = ({ name, entity }) =>
  component({
    name: `${name}Skeleton`,
    doc: 'The shape of the page while it loads.',
    template: `<entity-${entity.name}-skeleton like="row" [count]="1" />
<ds-skeleton-group [label]="'Loading' | text">
  <ds-skeleton shape="block" ratio="16 / 7" />
  <ds-skeleton [lines]="4" />
</ds-skeleton-group>`,
    styles: ':host { display: grid; gap: calc(var(--space) * 6); }',
    members: '',
  });

function specPart(at) {
  const { domain, page, entity, name, steps, actions, dates } = at;
  const { typeName: Type, propertyName, contextKey } = entity;
  const seed = many(entity);
  const manyName = pascal(entity.plural);
  const title = `${propertyName}Title(ONE)`;
  const heading = `(await screen.findAllByText(${title})).length`;
  const tests = [
    `it('shows the one from the address', async () => {
    openPage();

    expect(${heading}).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(${title});
  });`,
    `it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(HTMLElement);
  });`,
    `it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(${heading}).toBeGreaterThan(0);
  });`,
  ];
  const start = steps && entity.statuses.find(({ next = [] }) => next.some((one) => domain.verbs.includes(one)));
  if (start) {
    const FINALS = ['blocked', 'cancelled', 'closed', 'declined', 'dismissed', 'ended', 'refunded', 'rejected', 'withdrawn'];
    const to = start.next.filter((one) => domain.verbs.includes(one)).sort((a, b) => Number(FINALS.includes(a)) - Number(FINALS.includes(b)))[0];
    tests.push(`it('takes the next step', async () => {
    const fake = openPage({ status: '${start.value}' });

    await userEvent.click(await screen.findByRole('button', { name: '${VERBS[to]}' }));
    ${FINALS.includes(to) ? "await userEvent.click(await screen.findByRole('button', { name: 'Yes, go on' }));" : ''}

    await expect.poll(() => fake.get${manyName}()).toMatchObject([{ status: '${to}' }]);
  });`);
  }
  if (actions.length) {
    const [action] = actions;
    tests.push(`it('offers only what this market can do', async () => {
    openPage({ unavailable: [${actions.slice(1).map((one) => `'${one.name}'`).join(', ')}] });

    await userEvent.click(await screen.findByRole('button', { name: '${action.label}' }));
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([{ name: '${action.name}', params: { ${contextKey}: ONE.id } }]);
    ${actions[1] ? `expect(screen.queryByRole('menuitem', { name: '${actions[1].label}' })).toBeNull();` : ''}
  });`);
  } else if (dates.length) {
    tests.push(`it('says what happened when', async () => {
    openPage();

    expect(await screen.findByRole('heading', { name: 'What happened when' })).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('${dates[0].label}')).length).toBeGreaterThan(0);
  });`);
  }
  return spec(
    name,
    `describe(${name}, () => {
  ${tests.join('\n\n  ')}

  const ONE = ${propertyName}Mother.build({ id: 'demo:4' });

  function openPage({ id = ONE.id, refusal${start ? ', status = ONE.status' : ''}${actions.length ? ', unavailable = []' : ''} }: {
    readonly id?: string;
    readonly refusal?: number;
    ${start ? `readonly status?: ${Type}Status;` : ''}
    ${actions.length ? 'readonly unavailable?: readonly string[];' : ''}
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provide${domain.typeName}Fakes({ ${seed}: [${start ? '{ ...ONE, status }' : 'ONE'}] }),
        ${needsApi(domain) ? 'provideApiClientFake(),' : ''}
        ${actions.length ? 'provideActionsFake(),' : ''}
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { params: of({ id }) } },
      ],
    });
    ${actions.length ? 'TestBed.inject(ActionsFake).setUnavailable(...unavailable);' : ''}
    const fake = TestBed.inject(${Type}RepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(${name});
    return fake;
  }
});
`,
  );
}
