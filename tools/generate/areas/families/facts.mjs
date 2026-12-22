/** What the market's catalog knows about a listing: the few facts that matter, or all of them. */
import { number, text } from '../options.mjs';
import { about } from './about.mjs';

const field = (fact) =>
  `<core-field [attribute]="${fact}.attribute" [value]="${fact}.value" />`;

/** Only the value, in few words: a grade says its name, not the whole scale. */
const value = (fact) =>
  field(fact).replace('<core-field', '<core-field surface="table-cell"');

const FACTS = {
  icons: {
    doc: 'The facts beside each other, to take in at a glance.',
    template: `<dl>
  @for (fact of facts(); track fact.attribute.name) {
    <div>
      <dt>{{ fact.attribute.label | text }}</dt>
      <dd>${value('fact')}</dd>
    </div>
  }
</dl>`,
    styles: `dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr)); gap: calc(var(--space) * 4); margin: 0; }
dt { color: var(--color-text-muted); font-size: 0.8125rem; }
dd { margin: 0; font-weight: 600; }`,
  },
  table: {
    doc: 'Name and value on one line each.',
    template: `<dl>
  @for (fact of facts(); track fact.attribute.name) {
    <div>
      <dt>{{ fact.attribute.label | text }}</dt>
      <dd>${value('fact')}</dd>
    </div>
  }
</dl>`,
    styles: `dl { margin: 0; }
div { display: flex; justify-content: space-between; gap: calc(var(--space) * 4); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }
dt { color: var(--color-text-muted); }
dd { margin: 0; text-align: end; font-weight: 600; }`,
  },
};

/** A market with one listing type, which the listing of a test belongs to. */
const catalogBase = (at, more) => {
  const base = about(at, 'listing', {
    with: "type: 'apartment', attributes: createApartmentValues()",
    without: 'attributes: {}',
    empty: 'Nothing more is known about this one yet',
    ...more,
  });
  return {
    ...base,
    injects: `${base.injects}
  private readonly market = inject(MarketStore);`,
    mount: {
      ...base.mount,
      providers: ['provideFieldRegistryFake()'],
      arrange: "useMarket({ market: 'wheels', catalog: { apartment } });",
    },
    testing: [...base.testing, 'core/catalog/testing'],
    testFrom: { apartment: 'core/catalog/testing' },
  };
};

export const keyFacts = (at) => {
  const base = catalogBase(at, { isEmpty: '!facts().length' });
  return {
    ...base,
    doc: 'The few facts people decide by, which the market picked for its cards.',
    options: [
      text('title', 'Heading for screen readers', 'Key facts'),
      number('count', 'How many facts', 6, 2, 12),
    ],
    inputs: [
      ...base.inputs,
      {
        name: 'facts',
        type: 'readonly AttributeWithValue[]',
        value: 'facts()',
      },
    ],
    members: `  protected readonly facts = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const type = listing && this.market.configuration().catalog[listing.type];
    return type ? cardAttributes(type, listing.attributes, this.options.count) : [];
  });`,
    designs: FACTS,
    skeleton: 'bar',
    proof: '/^82/',
    tests: [
      `  it('leaves out what the market doesn’t show on its cards', async () => {
    mountKeyFacts({ design: 'table' });

    await screen.findByText('Floor area');
    expect(screen.queryByText('Heating')).toBeNull();
  });`,
      `  it('stops where the market said', async () => {
    mountKeyFacts({ design: 'table', options: { count: 2 } });

    expect(await screen.findAllByRole('term')).toHaveLength(2);
  });`,
    ],
  };
};

const rows = `<dl>
        @for (fact of group.attributes; track fact.attribute.name) {
          <div>
            <dt>{{ fact.attribute.label | text }}</dt>
            <dd>${field('fact')}</dd>
          </div>
        }
      </dl>`;
const ROWS = `dl { margin: 0; }
div { display: grid; grid-template-columns: minmax(7rem, 2fr) 3fr; gap: calc(var(--space) * 4); padding: calc(var(--space) * 2) 0; border-block-end: 1px solid var(--color-border); }
dt { color: var(--color-text-muted); }
dd { margin: 0; }
`;

const SPECIFICATIONS = {
  table: {
    doc: 'Everything in one table, two columns wide where there is room.',
    template: `<div class="columns">
  @for (group of groups(); track group.label) {
    ${rows}
  }
</div>`,
    styles: `${ROWS}
.columns { display: block; padding: 0; border: 0; }
@container (width >= 48rem) { .columns { columns: 2; column-gap: calc(var(--space) * 10); } dl div { break-inside: avoid; } }`,
  },
  accordion: {
    doc: 'Groups that open and close, the first one open.',
    template: `<ds-accordion>
  @for (group of groups(); track group.label) {
    <ds-accordion-item [heading]="group.label ?? 'General' | text" [open]="$first">
      ${rows}
    </ds-accordion-item>
  }
</ds-accordion>`,
    styles: ROWS,
  },
};

export const specifications = (at) => {
  const base = catalogBase(at, { isEmpty: '!groups().length' });
  return {
    ...base,
    doc: 'Everything the seller filled in, in the groups of the market’s catalog.',
    options: [text('title', 'Heading', 'Specifications')],
    inputs: [
      { name: 'groups', type: 'readonly AttributeGroup[]', value: 'groups()' },
    ],
    above: '<h2>{{ options.title | text }}</h2>',
    styles: `:host { display: block; container-type: inline-size; }
h2 { margin: 0 0 calc(var(--space) * 4); font: 600 1.375rem var(--font-heading); }`,
    members: `  protected readonly groups = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const type = listing && this.market.configuration().catalog[listing.type];
    return type ? groupAttributes(type, listing.attributes) : [];
  });`,
    designs: SPECIFICATIONS,
    skeleton: 'table',
    proof: "'Floor area'",
    tests: [
      `  it('opens one group after the other', async () => {
    mountSpecifications({ design: 'accordion' });
    const energy = await screen.findByText('Energy');
    expect(energy.closest('details')?.open).toBe(false);

    await userEvent.click(energy);

    await expect.poll(() => energy.closest('details')?.open).toBe(true);
  });`,
      `  it('has a line for everything the seller filled in', async () => {
    mountSpecifications({ design: 'table' });

    await screen.findByText('Floor area');
    expect(screen.getByText('Heating')).toBeInstanceOf(HTMLElement);
  });`,
    ],
  };
};
