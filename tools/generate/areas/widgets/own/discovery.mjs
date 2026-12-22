/** Widgets that help people find something without searching, whose designs have names of their own. */
import { plain, spec } from '../../code.mjs';
import { number, text } from '../../options.mjs';
import { seedOf, several } from '../../families/about.mjs';
import { collection } from '../../families/collection.mjs';
import { BOX, MUTED, PLAIN_LIST, WITH_HEADING } from '../../families/dress.mjs';
import {
  TIME_BOXES,
  timeBoxes,
  timeLeftMembers,
  timeLeftParts,
} from '../../families/time-left.mjs';

const HEADING = '<h2>{{ options.title | text }}</h2>';

/** Everything the market sorts its things by. */
export function categoryMenu(at) {
  const base = several(at, 'category', {
    request:
      "{ sort: 'position', filters: { status: 'visible' }, pageSize: 100 }",
    empty: 'This market doesn’t sort what it has yet',
    seed: '{ categories }',
    fixtures: `const categories = [
  categoryMother.build({ id: 'demo:1', name: 'Bikes', parentId: undefined, listings: 48 }),
  categoryMother.build({ id: 'demo:2', name: 'Road bikes', parentId: 'demo:1', listings: 31 }),
  categoryMother.build({ id: 'demo:3', name: 'Parts', parentId: undefined, listings: 9 }),
];`,
  });
  return {
    ...base,
    injects: `${base.injects}
  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);`,
    doc: 'Everything the market sorts its things by, with what belongs below it.',
    options: [text('title', 'Heading', 'Categories')],
    above: HEADING,
    styles: WITH_HEADING,
    inputs: [
      {
        name: 'groups',
        type: 'readonly CategoryMenuGroup[]',
        value: 'groups()',
      },
    ],
    parts: [
      plain(
        'CategoryMenuGroup',
        `/** A category at the top, with what belongs to it. */
export interface CategoryMenuGroup {
  readonly category: Category;
  readonly children: readonly Category[];
}

/** Whatever has no parent among them comes to the top, so nothing gets lost. */
export function groupCategories(categories: readonly Category[]): readonly CategoryMenuGroup[] {
  const ids = new Set(categories.map(({ id }) => id));
  return categories
    .filter(({ parentId }) => !parentId || !ids.has(parentId))
    .map((category) => ({
      category,
      children: categories.filter(({ parentId }) => parentId === category.id),
    }));
}
`,
        { isPrivate: true },
      ),
      spec(
        'CategoryMenuGroup',
        `describe(groupCategories, () => {
  it('puts what belongs to something below it', () => {
    const groups = groupCategories([
      categoryMother.build({ id: 'demo:1', name: 'Bikes', parentId: undefined }),
      categoryMother.build({ id: 'demo:2', name: 'Road bikes', parentId: 'demo:1' }),
    ]);

    expect(groups).toMatchObject([{ category: { name: 'Bikes' }, children: [{ name: 'Road bikes' }] }]);
  });

  it('keeps one whose parent is hidden', () => {
    const groups = groupCategories([categoryMother.build({ name: 'Road bikes', parentId: 'demo:9' })]);

    expect(groups).toMatchObject([{ category: { name: 'Road bikes' }, children: [] }]);
  });
});
`,
      ),
    ],
    outputs: [{ name: 'opened', type: 'string', call: 'open($event)' }],
    members: `  protected readonly groups = computed(() =>
    groupCategories(this.categories.hasValue() ? (this.categories.value()?.items ?? []) : []),
  );

  protected open(id: string): void {
    const { market } = this.market.configuration();
    void this.router.navigateByUrl(marketUrl(market, \`discovery/categories/category/\${id}\`));
  }`,
    designs: {
      tree: {
        doc: 'Opens step by step, for many levels at the side of a page.',
        template: `<ds-tree [label]="options().title | text" [nodes]="nodes()" [selected]="undefined" (selectedChange)="opened.emit($event ?? '')" />`,
        members: `  protected readonly nodes = computed((): readonly TreeNode[] =>
    this.groups().map(({ category, children }) => ({
      ...nodeOf(category),
      ...(children.length && { children: children.map(nodeOf) }),
    })),
  );`,
        before: `const nodeOf = ({ id, name }: Category): TreeNode => ({ value: id, label: name });`,
      },
      tiles: {
        doc: 'A picture for each, for markets people look around in.',
        template: `<ul>
  @for (group of groups(); track group.category.id) {
    <li><entity-category-tile [category]="group.category" [link]="'discovery/categories/category/' + group.category.id" /></li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(45%, 11rem), 1fr)); gap: calc(var(--space) * 3); }`,
      },
    },
    skeleton: 'list',
    proof: "'Bikes'",
    tests: [
      `  it('leads from a picture to its category', async () => {
    mountCategoryMenu({ design: 'tiles' });

    const link = await screen.findByRole('link', { name: /Bikes/ });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/discovery/categories/category/demo:1');
    expect(screen.queryByText('Road bikes')).toBeNull();
  });`,
      `  it('opens a category from the tree', async () => {
    mountCategoryMenu({ design: 'tree' });

    await userEvent.click(await screen.findByText('Parts'));

    await expect
      .poll(() => TestBed.inject(Location).path())
      .toBe('/wheels/discovery/categories/category/demo:3');
  });`,
    ],
    testFrom: { Location: '@angular/common' },
  };
}

/** What others buy with it. */
export function boughtTogether(at) {
  const base = several(at, 'listing', {
    request: '',
    empty: 'Nothing goes with this one yet',
    seed: `{ listings }`,
    fixtures: `const price = (amount: number) => ({ amount, currency: 'EUR' });
const listings = [
  listingMother.build({ id: 'demo:1', title: 'Road bike', price: price(900), saleMode: 'fixed-price', categoryId: 'demo:5' }),
  listingMother.build({ id: 'demo:2', title: 'Helmet', price: price(80), saleMode: 'fixed-price', categoryId: 'demo:5' }),
  listingMother.build({ id: 'demo:3', title: 'Lock', price: price(20), saleMode: 'fixed-price', categoryId: 'demo:5' }),
];`,
  });
  const [listings] = base.resources;
  const choose = `<ds-checkbox [checked]="!leftOut().includes(listing.id)" (checkedChange)="toggled.emit(listing.id)" [label]="listing | listingTitle" />`;
  const total = `<p class="total">{{ 'Together' | text }} <strong>{{ total() | money }}</strong></p>`;
  const add = `<button type="button" dsButton [disabled]="!count()" (click)="added.emit()">{{ 'Put {count} in the bag' | text: { count: count() } }}</button>`;
  return {
    ...base,
    injects: `${base.injects}
  private readonly actions = inject(Actions);
  private readonly version = readFromPage(CHOSEN_VARIANT);`,
    about: {
      id: 'listingId',
      member: 'listingId',
      hint: 'Open a listing to see what goes with it',
    },
    resources: [
      {
        name: 'one',
        call: 'this.store.one(() => this.listingId)',
        failed: 'We couldn’t load this listing',
      },
      {
        ...listings,
        call: `this.store.list(() => {
    const listing = this.one.hasValue() ? this.one.value() : undefined;
    return listing && { filters: { categoryId: listing.categoryId, status: 'live' }, pageSize: this.options.count + 1 };
  })`,
        isEmpty: 'together().length < 2',
      },
    ],
    doc: 'What others buy with it: choose what you need, and put all of it in the bag at once.',
    options: [
      text('title', 'Heading', 'Often bought together'),
      number('count', 'How many besides this one', 2, 1, 5),
    ],
    above: HEADING,
    styles: `${WITH_HEADING}
.total { margin: 0; }
.total strong { margin-inline-start: calc(var(--space) * 2); font-size: 1.25rem; }`,
    inputs: [
      { name: 'listings', type: 'readonly Listing[]', value: 'together()' },
      { name: 'leftOut', type: 'readonly string[]', value: 'leftOut()' },
      { name: 'total', type: 'Money', value: 'total()' },
      { name: 'count', type: 'number', value: 'chosen().length' },
      { name: 'canBuy', type: 'boolean', value: 'canBuy()' },
    ],
    outputs: [
      { name: 'toggled', type: 'string', call: 'toggle($event)' },
      { name: 'added', call: 'addAll()' },
    ],
    members: `  private readonly variant = computed(() =>
    chosenVariant(this.one.hasValue() ? this.one.value() : undefined, this.version()),
  );
  /** The one of the page first, the way somebody chose it. */
  protected readonly together = computed((): readonly Listing[] => {
    const page = this.one.hasValue() ? this.one.value() : undefined;
    if (!page) return [];
    const one = asVariant(page, this.variant());
    const all = this.listings.hasValue() ? (this.listings.value()?.items ?? []) : [];
    const others = all.filter(({ id, saleMode }) => id !== one.id && saleMode === 'fixed-price');
    return [one, ...others.slice(0, this.options.count)];
  });
  protected readonly leftOut = signal<readonly string[]>([]);
  protected readonly chosen = computed(() => this.together().filter(({ id }) => !this.leftOut().includes(id)));
  protected readonly total = computed(() => {
    const [{ price }] = this.together();
    return sumMoney(this.chosen().map((listing) => listing.price), price.currency);
  });
  protected readonly canBuy = computed(() => this.actions.isAvailable('bag.add'));

  protected toggle(id: string): void {
    this.leftOut.update((ids) => (ids.includes(id) ? ids.filter((one) => one !== id) : [...ids, id]));
  }

  protected async addAll(): Promise<void> {
    const variant = this.variant()?.id;
    for (const { id } of this.chosen()) {
      const isOfPage = id === this.listingId;
      await this.actions.run({
        name: 'bag.add',
        params: { listingId: id, ...(isOfPage && variant && { variant }) },
      });
    }
  }`,
    designs: {
      equation: {
        doc: 'Picture plus picture is one price: quick to understand.',
        template: `<ul>
  @for (listing of listings(); track listing.id) {
    <li [class.out]="leftOut().includes(listing.id)">
      <entity-listing-picture [listing]="listing" />
      ${choose}
      <span>{{ listing.price | money }}</span>
    </li>
  }
</ul>
<div class="end">
  ${total}
  @if (canBuy()) {
    ${add}
  }
</div>`,
        styles: `${PLAIN_LIST}
ul { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 12rem); gap: calc(var(--space) * 8); }
li { position: relative; display: grid; align-content: start; gap: calc(var(--space) * 2); font-size: 0.9375rem; }
li:not(:last-child)::after { content: '+'; position: absolute; inset-block-start: 3rem; inset-inline-end: calc(var(--space) * -6); font-size: 1.5rem; ${MUTED} }
.out entity-listing-picture { opacity: 0.4; }
.end { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 4); margin-block-start: calc(var(--space) * 5); }`,
      },
      list: {
        doc: 'One line for each, with a box to tick, for the side of a page.',
        template: `<ul>
  @for (listing of listings(); track listing.id) {
    <li>${choose} <span>{{ listing.price | money }}</span></li>
  }
</ul>
${total}
@if (canBuy()) {
  ${add}
}`,
        styles: `:host { display: grid; gap: calc(var(--space) * 3); justify-items: start; }
${PLAIN_LIST}
ul { inline-size: 100%; }
li { display: flex; justify-content: space-between; align-items: center; gap: calc(var(--space) * 3); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }`,
      },
    },
    mount: {
      ...base.mount,
      context: "{ listingId: 'demo:1' }",
      emptySeed: '{ listings: listings.slice(0, 1) }',
      providers: ['provideActionsFake()'],
    },
    skeleton: 'list',
    proof: "'€1,000'",
    tests: [
      `  it('adds up only what somebody wants', async () => {
    mountBoughtTogether();

    await userEvent.click(await screen.findByRole('checkbox', { name: 'Helmet' }));

    expect(await screen.findByText('€920')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('puts all of it in the bag', async () => {
    mountBoughtTogether();
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Lock' }));

    await userEvent.click(screen.getByRole('button', { name: 'Put 2 in the bag' }));

    await expect.poll(() => TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'bag.add', params: { listingId: 'demo:1' } },
      { name: 'bag.add', params: { listingId: 'demo:2' } },
    ]);
  });`,
    ],
  };
}

/** Similar listings, as they are or compared line by line. */
export const similarListings = (at) => {
  const base = collection({
    entity: 'listing',
    doc: 'Others of the same kind, for people who aren’t sure yet.',
    title: 'Similar listings',
    empty: 'There is nothing like it at the moment',
    sort: '-favorites',
  })(at);
  const [listings] = base.resources;
  return {
    ...base,
    about: {
      id: 'listingId',
      member: 'listingId',
      hint: 'Open a listing to see others like it',
    },
    resources: [
      {
        name: 'one',
        call: 'this.store.one(() => this.listingId)',
        failed: 'We couldn’t load this listing',
      },
      {
        ...listings,
        call: `this.store.list(() => {
    const listing = this.one.hasValue() ? this.one.value() : undefined;
    return listing && {
      sort: '-favorites',
      filters: { categoryId: listing.categoryId, status: 'live' },
      // One more, because the one on the page is left out.
      pageSize: this.options.count + 1,
    };
  })`,
        isEmpty: '!others().length',
      },
    ],
    inputs: [{ ...base.inputs[0], value: 'others()' }],
    members: `  protected readonly others = computed(() =>
    (this.listings.hasValue() ? (this.listings.value()?.items ?? []) : [])
      .filter(({ id }) => id !== this.listingId)
      .slice(0, this.options.count),
  );`,
    mount: {
      ...base.mount,
      context: "{ listingId: 'demo:4' }",
      seed: seedOf(
        at,
        "{ listings: listingMother.list(4, { categoryId: 'demo:5', status: 'live', favorites: 7 }) }",
      ),
      emptySeed:
        "{ listings: listingMother.list(4, { categoryId: 'demo:5', status: 'live' }).slice(3) }",
    },
  };
};

const HIGHEST_DISCOUNT = `  protected readonly listing = computed(() => {
    const all = this.listings.hasValue() ? (this.listings.value()?.items ?? []) : [];
    return all.toSorted((one, other) => savedOn(other) - savedOn(one)).find((one) => savedOn(one) > 0);
  });
  protected readonly saved = computed(() => {
    const listing = this.listing();
    return listing ? savedOn(listing) : 0;
  });`;

/** The best price of today. */
export function dealOfTheDay(at) {
  const base = several(at, 'listing', {
    request:
      "{ sort: '-favorites', filters: { status: 'live' }, pageSize: 48 }",
    empty: 'There is no deal today. Come back tomorrow',
    seed: `{ listings }`,
    fixtures: `const listings = [
  listingMother.build({ id: 'demo:1', title: 'Desk lamp', price: { amount: 90, currency: 'EUR' }, previousPrice: { amount: 100, currency: 'EUR' } }),
  listingMother.build({ id: 'demo:2', title: 'Oak table', price: { amount: 300, currency: 'EUR' }, previousPrice: { amount: 400, currency: 'EUR' } }),
];`,
  });
  const off = `<ds-badge tone="danger" variant="solid">{{ '{percent}% off' | text: { percent: saved() } }}</ds-badge>`;
  return {
    ...base,
    resources: [{ ...base.resources[0], isEmpty: '!listing()' }],
    doc: 'What costs least compared to before, for one day.',
    options: [text('title', 'Heading', 'Deal of the day')],
    above: HEADING,
    styles: WITH_HEADING,
    parts: [
      plain(
        'SavedOn',
        `/** How much cheaper it is than before, in percent. */
export function savedOn({ price, previousPrice }: Pick<Listing, 'price' | 'previousPrice'>): number {
  if (!previousPrice?.amount) return 0;
  return Math.max(0, Math.round((1 - price.amount / previousPrice.amount) * 100));
}
`,
        { isPrivate: true },
      ),
      spec(
        'SavedOn',
        `describe(savedOn, () => {
  const price = (amount: number) => ({ amount, currency: 'EUR' });

  it.each([
    [75, 100, 25],
    [100, 100, 0],
    [120, 100, 0],
  ])('%i after %i saves %i percent', (now, before, saved) => {
    expect(savedOn({ price: price(now), previousPrice: price(before) })).toBe(saved);
  });

  it('is nothing when it always cost the same', () => {
    expect(savedOn({ price: price(75) })).toBe(0);
  });
});
`,
      ),
    ],
    members: `  /** The one that got cheapest. */
${HIGHEST_DISCOUNT}`,
    inputs: [
      { name: 'listing', type: 'Listing', value: 'listing()!' },
      { name: 'saved', type: 'number', value: 'saved()' },
    ],
    designs: {
      hero: {
        doc: 'Half the width for the picture, half for the price.',
        template: `<div class="hero">
  <entity-listing-picture [listing]="listing()" />
  <div class="words">
    ${off}
    <h3>{{ listing() | listingTitle }}</h3>
    <p class="price"><strong>{{ listing().price | money }}</strong> @if (listing().previousPrice; as before) { <s>{{ before | money }}</s> }</p>
    <a dsButton size="large" [coreMarketLink]="'listing/details/' + listing().id">{{ 'Have a look' | text }}</a>
  </div>
</div>`,
        styles: `.hero { display: grid; gap: calc(var(--space) * 6); align-items: center; ${BOX} }
@container (width >= 44rem) { .hero { grid-template-columns: 1fr 1fr; } }
.words { display: grid; justify-items: start; gap: calc(var(--space) * 3); }
h3 { margin: 0; font: 600 clamp(1.5rem, 4cqi, 2.25rem) / 1.2 var(--font-heading); }
.price { margin: 0; }
.price strong { font-size: 1.5rem; }
s { ${MUTED} }`,
      },
      tile: {
        doc: 'One tile among others.',
        template: `<div class="tile">
  ${off}
  <entity-listing-minimal-card [listing]="listing()" [link]="'listing/details/' + listing().id" />
</div>`,
        styles: `.tile { position: relative; max-inline-size: 20rem; }
ds-badge { position: absolute; inset-block-start: calc(var(--space) * 2); inset-inline-start: calc(var(--space) * 2); z-index: 1; }`,
      },
    },
    mount: {
      ...base.mount,
      emptySeed:
        '{ listings: listingMother.list(2, { previousPrice: undefined }) }',
    },
    skeleton: 'card',
    proof: "'Oak table'",
    tests: [
      `  it('picks the one that got cheapest, and says by how much', async () => {
    mountDealOfTheDay({ design: 'hero' });

    expect(await screen.findByText('25% off')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Desk lamp')).toBeNull();
  });`,
    ],
  };
}

/** How long the prices of a promotion last. */
export function dealCountdown(at) {
  const base = several(at, 'promotion', {
    request: "{ sort: 'endsAt', filters: { status: 'active' }, pageSize: 1 }",
    empty: 'Nothing is reduced at the moment',
    seed: '{ promotions: [promotion] }',
    fixtures: `const promotion = promotionMother.build({
  id: 'demo:1',
  name: 'Spring sale',
  status: 'active',
  startsAt: new Date(Date.now() - 86_400_000).toISOString(),
  endsAt: new Date(Date.now() + 3 * 86_400_000 + 60_000).toISOString(),
});`,
  });
  return {
    ...base,
    doc: 'How long the prices of a promotion last. It never starts again by itself.',
    options: [
      text('title', 'Heading', 'Only for a while'),
      text('link', 'Text of the link', 'See what is reduced'),
    ],
    above: HEADING,
    styles: `${WITH_HEADING}
p { margin: calc(var(--space) * 3) 0 0; }`,
    inputs: [
      {
        name: 'promotion',
        type: 'Promotion',
        value: 'promotions.value().items[0]',
      },
      { name: 'time', type: 'TimeLeft', value: 'time()' },
    ],
    parts: timeLeftParts(),
    members: timeLeftMembers(
      'this.promotions.hasValue() ? this.promotions.value()?.items[0]?.endsAt : undefined',
    ),
    below: `@if (promotions.value().items[0]; as promotion) {
  <p><a dsLink coreMarketLink="discovery/deals/deals">{{ options.link | text }}</a></p>
}`,
    designs: {
      one: {
        doc: 'Days, hours and minutes in boxes.',
        template: `<strong>{{ promotion() | promotionTitle }}</strong>
${timeBoxes()}`,
        styles: `strong { display: block; margin-block-end: calc(var(--space) * 3); }
${TIME_BOXES}`,
      },
    },
    skeleton: 'bar',
    proof: "'Spring sale'",
    tests: [
      `  it('says how long it lasts', async () => {
    mountDealCountdown();

    expect(await screen.findByRole('timer', { name: '3 days and 0 hours left' })).toBeInstanceOf(HTMLElement);
  });`,
      `  it('leads to everything that is reduced', async () => {
    mountDealCountdown();

    const link = await screen.findByRole('link', { name: 'See what is reduced' });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/discovery/deals/deals');
  });`,
    ],
  };
}
