/** `kits/<domain>/ui`: how listings of one trade look, are found, compared and sold, by what people in it ask about. */
import { sentence } from '../names.mjs';
import { component, plain, spec } from './code.mjs';
import { CONTENT } from './kits/index.mjs';
import { literal, quote } from './options.mjs';

/** How a value reads in a test, for the types whose text is easy to foresee. */
const WORDS = {
  text: ({ example }) => example,
  'single-choice': ({ example }) => example,
  year: ({ example }) => String(example),
  number: ({ example, unit }) => amount(example, unit),
  measurement: ({ example, unit }) => amount(example, unit),
};
const amount = (value, unit) =>
  `${value.toLocaleString('en-GB')}${unit ? ` ${unit}` : ''}`;

export function kitUiParts({ name, typeName }) {
  const { facts } = CONTENT[name];
  const constant = `${name.replaceAll('-', '_').toUpperCase()}_TYPE`;
  const attributes = facts.map(
    ({ name: attribute, label, type, unit, options, onCard, filter }) => ({
      name: attribute,
      label,
      type,
      unit,
      options,
      group: onCard ? undefined : 'In detail',
      filter,
      onCard,
    }),
  );
  const known = facts.filter(({ type }) => WORDS[type]);
  const [first] = known.filter(({ onCard }) => onCard);
  const other = known.find((one) => one !== first && one.others?.length);
  const choice = facts.find(
    ({ onCard, type }) => onCard && type === 'single-choice',
  );
  const inType = `  /** What there is to say about it. A market can ask for more, or for less. */
  readonly type = input<ListingType>(${constant});`;
  const link = `@if (link(); as path) {
      <a dsCardLink [coreMarketLink]="path">{{ listing() | listingTitle }}</a>
    } @else {
      {{ listing() | listingTitle }}
    }`;
  const LINK = `  /** The page about it, within the market. */
  readonly link = input<string>();`;
  const own = (part) => `${typeName}${part}`;
  const tag = (part) => `kits-${name}-${part}`;
  const listing = `listingMother.build({ title: 'The one in the window', pictures: [], attributes: ${literal(
    Object.fromEntries(
      [first, other, choice]
        .filter(Boolean)
        .map((one) => [one.name, one.example]),
    ),
  )} })`;
  const mount = (part, bindings) => `  function mount${own(part)}() {
    TestBed.configureTestingModule({
      providers: [provideFieldRegistryFake(), provideRouter([])],
    });
    TestBed.createComponent(${own(part)}, { bindings: [${bindings}] });
  }`;
  const shows = (one) =>
    `expect(await screen.findByText(${quote(WORDS[one.type](one))})).toBeInstanceOf(HTMLElement);`;

  return [
    plain(
      own('Type'),
      `/** What people ask about ${sentence(name).toLowerCase()}. The first ones also stand on cards. */
export const ${constant}: ListingType = {
  label: '${sentence(name)}',
  attributes: ${literal(attributes)},
};`,
    ),
    component({
      name: own('Price'),
      isPrivate: true,
      doc: 'What it costs, and for how long.',
      template: `<strong>{{ listing().price | money }}</strong>
@if (listing().per !== 'once') {
  <span>/ {{ listing().per | choice: options }}</span>
}`,
      members: `  readonly listing = input.required<Listing>();

  protected readonly options = LISTING_PER_OPTIONS;`,
      styles: `strong { font: 600 1.125rem / 1.3 var(--font-heading); }
span { color: var(--color-text-muted); }`,
    }),
    component({
      name: own('Card'),
      doc: `One of them in a grid. The slot \`actions\` is for buttons.`,
      template: `<ds-card>
  <entity-listing-picture slot="media" [listing]="listing()" />
  <h3>${link}</h3>
  <core-card-attributes [type]="type()" [values]="listing().attributes" />
  <div slot="footer" class="foot">
    <${tag('price')} [listing]="listing()" />
    <ng-content select="[slot=actions]" />
  </div>
</ds-card>`,
      members: `  readonly listing = input.required<Listing>();
${LINK}
${inType}`,
      styles: `:host { display: block; }
h3 { margin: 0 0 calc(var(--space) * 2); font: 600 1.0625rem / 1.3 var(--font-heading); overflow-wrap: anywhere; }
.foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: calc(var(--space) * 2); }`,
    }),
    spec(
      own('Card'),
      `describe(${own('Card')}, () => {
  it('shows what counts most in this trade', async () => {
    mount${own('Card')}();

    expect(await screen.findByRole('link', { name: 'The one in the window' })).toBeInstanceOf(HTMLElement);
    ${shows(first)}
  });

${mount('Card', `inputBinding('listing', () => ${listing}), inputBinding('link', () => 'listing/details')`)}
});`,
    ),
    component({
      name: own('ResultRow'),
      doc: 'One of them in a list of results, with more facts than a card has room for.',
      template: `<entity-listing-picture [listing]="listing()" ratio="1" plain />
<div class="about">
  <h3>${link}</h3>
  <core-card-attributes [type]="type()" [values]="listing().attributes" [limit]="6" />
</div>
<${tag('price')} [listing]="listing()" />`,
      members: `  readonly listing = input.required<Listing>();
${LINK}
${inType}`,
      styles: `:host { position: relative; display: grid; grid-template-columns: clamp(5rem, 25%, 9rem) 1fr; gap: calc(var(--space) * 2) calc(var(--space) * 4); align-items: start; padding-block: calc(var(--space) * 4); border-block-end: 1px solid var(--color-border); }
entity-listing-picture { grid-row: span 2; overflow: hidden; border-radius: var(--radius); }
h3 { margin: 0 0 var(--space); font: 600 1.0625rem / 1.3 var(--font-heading); overflow-wrap: anywhere; }`,
    }),
    spec(
      own('ResultRow'),
      `describe(${own('ResultRow')}, () => {
  it('names it with its facts', async () => {
    mount${own('ResultRow')}();

    expect(await screen.findByRole('heading', { name: 'The one in the window' })).toBeInstanceOf(HTMLElement);
    ${shows(first)}
  });

${mount('ResultRow', `inputBinding('listing', () => ${listing})`)}
});`,
    ),
    component({
      name: own('SpecificationSheet'),
      doc: 'Everything the seller said, and what one may still ask.',
      template: `<core-specifications [type]="type()" [values]="values()" />
@if (open().length) {
  <p>{{ 'Not said yet:' | text }} @for (one of open(); track one.name) {<span>{{ one.label | text }}</span>}</p>
}`,
      members: `  readonly values = input.required<AttributeValues>();
${inType}

  /** What counts most is worth a question, the rest isn’t. */
  protected readonly open = computed(() =>
    this.type().attributes.filter(({ name, onCard }) => onCard && !hasValue(this.values()[name])),
  );`,
      styles: `p { color: var(--color-text-muted); }
span:not(:last-child)::after { content: ', '; }`,
    }),
    spec(
      own('SpecificationSheet'),
      `describe(${own('SpecificationSheet')}, () => {
  it('lists what the seller said', async () => {
    mount${own('SpecificationSheet')}({ '${first.name}': ${literal(first.example)} });

    expect(await screen.findByText(${quote(WORDS[first.type](first))})).toBeInstanceOf(HTMLElement);
  });

  it('names what is worth a question', async () => {
    mount${own('SpecificationSheet')}({});

    expect((await screen.findByText(/Not said yet/)).textContent).toContain(${quote(first.label)});
  });

  function mount${own('SpecificationSheet')}(values: AttributeValues) {
    TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
    TestBed.createComponent(${own('SpecificationSheet')}, {
      bindings: [inputBinding('values', () => values)],
    });
  }
});`,
    ),
    component({
      name: own('FilterGroup'),
      doc: 'What people narrow their search down with. The rest opens when somebody asks for it.',
      template: `<core-attribute-filters [type]="most()" [(values)]="values" />
@if (rest().attributes.length) {
  <details>
    <summary>{{ 'More filters' | text }}</summary>
    <core-attribute-filters [type]="rest()" [(values)]="values" />
  </details>
}
@if (count()) {
  <button type="button" dsButton variant="ghost" size="small" (click)="values.set({})">
    {{ 'Clear {count} filters' | text: { count: count() } }}
  </button>
}`,
      members: `  /** Only what is set. */
  readonly values = model<FilterValues>({});
${inType}

  protected readonly most = computed(() => this.only(true));
  protected readonly rest = computed(() => this.only(false));
  protected readonly count = computed(() => Object.keys(this.values()).length);

  private only(isMain: boolean): ListingType {
    const { attributes, ...type } = this.type();
    return {
      ...type,
      attributes: attributes.filter(
        ({ onCard, filter }) => filter && Boolean(onCard) === isMain,
      ),
    };
  }`,
      styles: `:host { display: grid; justify-items: start; gap: calc(var(--space) * 4); }
core-attribute-filters, details { inline-size: 100%; }
summary { display: flex; align-items: center; min-block-size: 44px; font-weight: 600; cursor: pointer; }
summary:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; border-radius: var(--radius); }`,
    }),
    spec(
      own('FilterGroup'),
      `describe(${own('FilterGroup')}, () => {
  it('narrows down, and starts over', async () => {
    const valuesChange = mount${own('FilterGroup')}();

    await userEvent.click(await screen.findByRole('checkbox', { name: ${quote((choice ?? facts.find(({ type }) => type === 'single-choice')).options[1])} }));
    await userEvent.click(await screen.findByRole('button', { name: 'Clear 1 filters' }));

    expect(valuesChange.mock.calls).toEqual([[{ '${(choice ?? facts.find(({ type }) => type === 'single-choice')).name}': [${quote((choice ?? facts.find(({ type }) => type === 'single-choice')).options[1])}] }], [{}]]);
  });

  function mount${own('FilterGroup')}() {
    const valuesChange = vi.fn<(values: FilterValues) => void>();
    TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
    TestBed.createComponent(${own('FilterGroup')}, {
      bindings: [outputBinding('valuesChange', valuesChange)],
    });
    return valuesChange;
  }
});`,
    ),
    component({
      name: own('SellSection'),
      doc: 'The part of the sell form about this trade, and how much of it is filled in.',
      template: `<ds-progress [value]="answered()" [max]="type().attributes.length" [label]="'Filled in' | text">{{ '{done} of {all} filled in' | text: { done: answered(), all: type().attributes.length } }}</ds-progress>
<core-attribute-form [type]="type()" [values]="values()" [submitLabel]="submitLabel()" [problems]="problems()" [busy]="busy()" (valuesChange)="known.set($event)" (submitted)="submitted.emit($event)" />`,
      members: `  readonly values = input<AttributeValues>({});
  readonly submitLabel = input.required<string>();
  readonly problems = input<readonly FieldProblem[]>([]);
  readonly busy = input(false, { transform: booleanAttribute });
${inType}

  readonly submitted = output<AttributeValues>();

  protected readonly known = linkedSignal(() => this.values());
  /** "No" is an answer only after somebody touched it, so it doesn’t count. */
  protected readonly answered = computed(
    () =>
      this.type().attributes.filter(({ name }) => {
        const value = this.known()[name];
        return value !== false && hasValue(value);
      }).length,
  );`,
      styles: ':host { display: grid; gap: calc(var(--space) * 5); }',
    }),
    spec(
      own('SellSection'),
      `describe(${own('SellSection')}, () => {
  it('counts what is filled in, and hands it on', async () => {
    const submitted = mount${own('SellSection')}({ '${first.name}': ${literal(first.example)} });
    expect(await screen.findByText('1 of ${facts.length} filled in')).toBeInstanceOf(HTMLElement);

    await userEvent.click(await screen.findByRole('button', { name: 'Go on' }));

    await expect.poll(() => submitted.mock.calls[0]?.[0]).toMatchObject({ '${first.name}': ${literal(first.example)} });
  });

  function mount${own('SellSection')}(values: AttributeValues) {
    const submitted = vi.fn<(values: AttributeValues) => void>();
    TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
    TestBed.createComponent(${own('SellSection')}, {
      bindings: [
        inputBinding('values', () => values),
        inputBinding('submitLabel', () => 'Go on'),
        outputBinding('submitted', submitted),
      ],
    });
    return submitted;
  }
});`,
    ),
    component({
      name: own('ComparisonColumn'),
      doc: 'One of several beside each other. What is different from the others stands out.',
      template: `<h3>${link}</h3>
<${tag('price')} [listing]="listing()" />
<dl>
  @for (row of rows(); track row.attribute.name) {
    <div [class.differs]="row.differs">
      <dt>{{ row.attribute.label | text }}</dt>
      <dd>
        @if (row.isKnown) {
          <core-field surface="comparison-cell" [attribute]="row.attribute" [value]="row.value" />
        } @else {
          <span aria-hidden="true">–</span>
          <span class="hidden">{{ 'Not said' | text }}</span>
        }
      </dd>
    </div>
  }
</dl>`,
      members: `  readonly listing = input.required<Listing>();
  /** What it is compared with. The rows are the same for all of them. */
  readonly others = input<readonly Listing[]>([]);
${LINK}
${inType}

  protected readonly rows = computed(() =>
    compareListings(this.type(), [
      this.listing().attributes,
      ...this.others().map(({ attributes }) => attributes),
    ]).map(({ attribute, values: [value], differs }) => ({
      attribute,
      value,
      differs,
      isKnown: hasValue(value),
    })),
  );`,
      styles: `:host { display: block; }
h3 { position: relative; margin: 0; font: 600 1.0625rem / 1.3 var(--font-heading); overflow-wrap: anywhere; }
dl { margin: calc(var(--space) * 4) 0 0; }
dl > div { min-block-size: 3.5rem; padding: calc(var(--space) * 2); border-block-start: 1px solid var(--color-border); }
dt { color: var(--color-text-muted); font-size: 0.875rem; }
dd { margin: 0; }
.differs { background: color-mix(in srgb, var(--color-primary) 8%, transparent); }
.differs dd { font-weight: 600; }
.hidden { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }`,
    }),
    spec(
      own('ComparisonColumn'),
      `describe(${own('ComparisonColumn')}, () => {
  it('has the same rows as the others, even where nothing was said', async () => {
    mount${own('ComparisonColumn')}();

    expect((await screen.findAllByRole('term')).map((term) => term.textContent?.trim())).toContain(${quote(other.label)});
    expect(screen.getByText('Not said')).toBeInstanceOf(HTMLElement);
  });

  function mount${own('ComparisonColumn')}() {
    TestBed.configureTestingModule({
      providers: [provideFieldRegistryFake(), provideRouter([])],
    });
    TestBed.createComponent(${own('ComparisonColumn')}, {
      bindings: [
        inputBinding('listing', () => listingMother.build({ attributes: ${literal({ [first.name]: first.example })} })),
        inputBinding('others', () => [listingMother.build({ attributes: ${literal({ [first.name]: first.example, [other.name]: other.example })} })]),
      ],
    });
  }
});`,
    ),
  ];
}
