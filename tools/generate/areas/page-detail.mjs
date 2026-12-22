/** Pages about one thing, whose id is in the address. */
import { entityOf } from './about.mjs';
import { permissionFor, pascal } from '../names.mjs';
import { detailPathFor } from './domain.mjs';
import { needsApi, tag } from './page-list.mjs';
import { REFERENCE_HOMES, aroundCell } from './fields-view.mjs';
import { component, framed, isPrivate, spec, titleOf } from './pages.mjs';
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
  const actions = domain.runs
    .filter((name) => ACTIONS[name])
    .map((name) => ({ name, label: ACTIONS[name][0], icon: ACTIONS[name][1] }));
  const related = isMain
    ? (domain.others.find(({ name }) => name === 'listing') ?? entity)
    : entity;
  const at = {
    domain,
    page,
    entity,
    isMain,
    actions,
    related,
    name: page.className,
    steps: isMain && domain.verbs.length ? partsOf(domain).steps : undefined,
    progress: isMain ? partsOf(domain).progress : undefined,
    long: entity.fields.filter(({ kind }) => kind === 'long-text'),
    dates: entity.fields.filter(({ kind }) => kind === 'date'),
    relatedLink: detailPathFor(domain, related),
  };
  at.prefix = tag(at);
  return [
    pagePart(at),
    headerPart(at),
    summaryPart(at),
    storyPart(at),
    relatedPart(at),
    skeletonPart(at),
    specPart(at),
  ];
}

function pagePart({
  domain,
  page,
  entity,
  isMain,
  name,
  prefix,
  steps,
  related,
  actions,
  dates,
}) {
  const { typeName: Type, variable, propertyName, contextKey } = entity;
  const permission =
    domain.access === 'permission'
      ? permissionFor(domain.areaName, domain.name, 'manage')
      : undefined;
  const call = isMain
    ? 'this.store.one(this.id)'
    : `this.store.${variable}(this.id)`;
  const field = entity.fields.find(({ kind }) => kind === 'long-text');
  const relatedCall = related === domain.main ? 'list' : many(related);
  const picture = entity.fields.find(
    ({ kind }) => kind === 'picture' || kind === 'pictures',
  );
  const isPublic = !isPrivate(domain);
  return component({
    name,
    doc: page.intro,
    before: actions.length
      ? `const ACTIONS: readonly MenuAction[] = [
  ${actions.map(({ name: action, label, icon }) => `{ name: '${action}', label: '${label}', icon: '${icon}' }`).join(',\n  ')},
];`
      : '',
    template: framed(
      page,
      `@if (${variable}.hasValue()) {
  @let shown = ${variable}.value();
  <${prefix}-header [${variable}]="shown">
    ${steps ? `<${domain.areaName}-${kebabOf(steps)} [statuses]="steps()" [busy]="moving.isBusy()" (chosen)="move($event)" />` : ''}
    <core-actions-menu ${actions.length ? '[actions]="actions" ' : ''}[params]="{ ${contextKey}: shown.id }" />
  </${prefix}-header>
  ${
    steps
      ? `@if (moving.problem(); as problem) {
    <ds-alert tone="danger">{{ problem | text }}</ds-alert>
  }`
      : ''
  }
  <div class="columns">
    <div>
      <${prefix}-main-section [${variable}]="shown" />
      ${
        dates.length
          ? `<section>
        <h2>{{ 'What happened when' | text }}</h2>
        <core-moments [moments]="moments()" />
      </section>`
          : ''
      }
    </div>
    <aside>
      <${prefix}-summary [${variable}]="shown" />
    </aside>
  </div>
  <${prefix}-related-section [items]="others()" />
} @else if (${variable}.error()) {
  <core-load-failure [error]="${variable}.error()" (retry)="${variable}.reload()" />
} @else {
  <${prefix}-skeleton />
}`,
      `{ ${contextKey}: id() }`,
    ),
    styles: `.columns { display: grid; gap: calc(var(--space) * 8); margin-block: calc(var(--space) * 6); }
.columns > div { display: grid; align-content: start; gap: calc(var(--space) * 8); min-inline-size: 0; }
h2 { margin: 0 0 calc(var(--space) * 4); font-family: var(--font-heading); font-size: 1.25rem; }
@media (width >= 60rem) { .columns { grid-template-columns: minmax(0, 1fr) 22rem; } aside { position: sticky; inset-block-start: calc(var(--space) * 4); align-self: start; } }`,
    members: `  private readonly store = inject(${domain.storeName});
${permission && steps ? '  private readonly permissions = inject(Permissions);' : ''}

  protected readonly id = injectRouteId();
  protected readonly ${variable} = ${call};
  private readonly around = this.store.${relatedCall}(() => ({ pageSize: ${related === entity ? 5 : 4} }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items${related === entity ? '.filter(({ id }) => id !== this.id())' : ''} : [],
  );
${actions.length ? '  protected readonly actions = ACTIONS;' : ''}
${
  dates.length
    ? `  protected readonly moments = computed((): readonly Moment[] => {
    const ${variable} = this.${variable}.hasValue() ? this.${variable}.value() : undefined;
    return [
      ${dates.map((date) => `{ label: '${date.label}', at: ${variable}?.${date.name} }`).join(',\n      ')},
    ];
  });`
    : ''
}
${
  steps
    ? `  protected readonly steps = computed(() =>
    this.${variable}.hasValue()${permission ? ` && this.permissions.can('${permission}')` : ''} ? this.store.steps(this.${variable}.value()) : [],
  );
  protected readonly moving = new Attempt();`
    : ''
}

  constructor() {
    describePage(() => {
      const ${variable} = this.${variable}.hasValue() ? this.${variable}.value() : undefined;
      return {
        title: ${variable} ? ${propertyName}Title(${variable}) : ${JSON.stringify(titleOf(page))},
        description: ${field ? `${variable}?.${field.name}` : JSON.stringify(page.intro)},${picture && isPublic ? `\n        image: ${variable}?.${picture.name}${picture.kind === 'pictures' ? '[0]' : ''}?.src,` : ''}${isPublic ? '' : '\n        isPrivate: true,'}
      };
    });
  }
${
  steps
    ? `
  protected async move(status: ${Type}Status): Promise<void> {
    const ${variable} = this.${variable}.value();
    if (!${variable}) return;
    await this.moving.run(async () => this.${variable}.set(await this.store.move(${variable}, status)));
  }`
    : ''
}`,
  });
}

const headerPart = ({ domain, name, entity, page }) => {
  const { typeName: Type, variable, propertyName } = entity;
  const back =
    domain.pages.find((one) => one.kind === 'list') ??
    domain.pages.find((one) => one.kind === 'overview');
  return component({
    name: `${name}Header`,
    doc: 'What it is, with what can be done about it beside it.',
    template: `${
      back
        ? `<a class="back" coreMarketLink="${back.path}">
  <ds-icon name="arrow-left" [size]="16" />
  {{ '${titleOf(back).replaceAll("'", '’')}' | text }}
</a>
`
        : ''
    }<div class="top">
  <entity-${entity.name}-header [${propertyName}]="${variable}()" />
  <div class="actions"><ng-content /></div>
</div>`,
    styles: `.back { display: inline-flex; align-items: center; gap: calc(var(--space) * 2); margin: 0 0 calc(var(--space) * 4); color: var(--color-text-muted); font-size: 0.875rem; }
.top, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); }
.top { justify-content: space-between; }
/* It measures itself, so it has no width of its own to give. */
entity-${entity.name}-header { flex: 1 1 100%; min-inline-size: 0; }`,
    members: `  readonly ${variable} = input.required<${Type}>();`,
  });
};

const summaryPart = ({ name, entity }) => {
  const homes = entity.fields.filter(
    (field) => field.nameField && REFERENCE_HOMES[field.entity],
  );
  return component({
    name: `${name}Summary`,
    doc: 'The facts, beside the page or below it where there is little room.',
    template: `<ds-card>
  <h2>{{ 'At a glance' | text }}</h2>
  <entity-${entity.name}-summary [${entity.propertyName}]="${entity.variable}()" />
  ${homes.length ? `<ul>\n    ${homes.map((field) => `<li>${aroundCell(field, `${entity.variable}()`)}</li>`).join('\n    ')}\n  </ul>` : ''}
</ds-card>`,
    styles: `h2 { margin: 0 0 calc(var(--space) * 3); font-family: var(--font-heading); font-size: 1.125rem; }
ul { display: grid; gap: calc(var(--space) * 2); margin: calc(var(--space) * 4) 0 0; padding: 0; list-style: none; }`,
    members: `  readonly ${entity.variable} = input.required<${entity.typeName}>();`,
  });
};

/** What is inside some of them: the text of a guide, the messages of a conversation. */
const INSIDES = {
  guide: `@for (section of guide().sections; track $index) {
  <section>
    <h2>{{ section.heading }}</h2>
    <p>{{ section.text }}</p>
  </section>
}`,
  order: `<section>
  <h2>{{ 'What was ordered' | text }}</h2>
  <ul class="lines">
    @for (line of order().lines; track $index) {
      <li>
        <ds-image ratio="1" [src]="line.picture?.src" alt="" />
        <a [coreMarketLink]="'listing/details/' + line.listingId">{{ line.listingName }}</a>
        <span>{{ line.quantity | number }} × {{ line.price | money }}</span>
      </li>
    }
  </ul>
</section>`,
  invoice: `<section>
  <h2>{{ 'What it is for' | text }}</h2>
  <ul class="lines">
    @for (line of invoice().lines; track $index) {
      <li>
        <span class="count">{{ line.quantity | number }} ×</span>
        <strong>{{ line.text }}</strong>
        <span>{{ line.price | money }}</span>
      </li>
    }
  </ul>
</section>`,
  shipment: `<section>
  <h2>{{ 'Where it was' | text }}</h2>
  <ds-timeline [label]="'Where it was' | text">
    @for (event of shipment().events; track $index) {
      <ds-timeline-item [heading]="event.text + ', ' + event.place" [time]="event.at | date" [dateTime]="event.at" state="done" />
    }
  </ds-timeline>
</section>`,
  conversation: `<section>
  <h2>{{ 'Messages' | text }}</h2>
  <ol>
    @for (message of conversation().messages; track message.id) {
      <li [class.own]="message.authorId === conversation().startedById">
        <strong>{{ message.authorName }}</strong>
        <p>{{ message.text }}</p>
        <time [attr.datetime]="message.at">{{ message.at | date }}</time>
      </li>
    }
  </ol>
</section>`,
};
const picturesOf = (entity) =>
  ['claim', 'review'].includes(entity.name)
    ? entity.fields
        .filter(({ kind }) => kind === 'pictures')
        .map(
          (field) => `@if (${entity.variable}().${field.name}.length) {
  <section>
    <h2>{{ '${field.label}' | text }}</h2>
    <ul class="pictures">
      @for (picture of ${entity.variable}().${field.name}; track $index) {
        <li><ds-image ratio="4 / 3" [src]="picture.src" [alt]="picture.alt" /></li>
      }
    </ul>
  </section>
}`,
        )
        .join('\n')
    : '';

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
  .join('\n')}
${(INSIDES[entity.name] ?? '').replaceAll(`${propertyName}()`, `${variable}()`)}
${picturesOf(entity)}`,
    styles: `:host { display: grid; gap: calc(var(--space) * 6); }
ul, ol { display: grid; gap: calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }
.lines li { display: grid; grid-template-columns: 3.5rem 1fr auto; align-items: center; gap: calc(var(--space) * 3); }
.count { color: var(--color-text-muted); }
.pictures { grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr)); }
ol li { justify-self: start; max-inline-size: min(100%, 34rem); padding: calc(var(--space) * 3) calc(var(--space) * 4); border-radius: var(--radius); background: var(--color-surface); }
.own { justify-self: end; background: color-mix(in srgb, var(--color-primary) 12%, var(--color-surface)); }
time { color: var(--color-text-muted); font-size: 0.75rem; }
h2 { margin: 0 0 calc(var(--space) * 2); font-family: var(--font-heading); font-size: 1.25rem; }
p { max-inline-size: 68ch; margin: 0; line-height: 1.6; white-space: pre-line; }`,
    members: `  readonly ${variable} = input.required<${Type}>();`,
  });
}

const relatedPart = ({ name, related, entity, relatedLink }) =>
  component({
    name: `${name}RelatedSection`,
    doc:
      related === entity
        ? `A few other ${nameMany(related)}. Not there when this is the only one.`
        : `A few ${nameMany(related)} that belong here.`,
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
  const start =
    steps &&
    entity.statuses.find(({ next = [] }) =>
      next.some((one) => domain.verbs.includes(one)),
    );
  if (start) {
    const FINALS = [
      'blocked',
      'cancelled',
      'closed',
      'declined',
      'dismissed',
      'ended',
      'refunded',
      'rejected',
      'withdrawn',
    ];
    const to = start.next
      .filter((one) => domain.verbs.includes(one))
      .sort(
        (a, b) => Number(FINALS.includes(a)) - Number(FINALS.includes(b)),
      )[0];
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
    openPage({ unavailable: [${actions
      .slice(1)
      .map((one) => `'${one.name}'`)
      .join(', ')}] });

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
        provideActionsFake(),
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id })) } },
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
