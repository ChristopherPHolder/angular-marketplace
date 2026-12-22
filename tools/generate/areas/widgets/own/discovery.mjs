/** Widgets that help people find something without searching, whose designs have names of their own. */
import { plain, spec } from '../../code.mjs';
import { lines, number, text } from '../../options.mjs';
import { injectStore, seedOf, several } from '../../families/about.mjs';
import { collection } from '../../families/collection.mjs';
import { BOX, MUTED, PLAIN_LIST, WITH_HEADING } from '../../families/dress.mjs';
import {
  FLIP_CLOCK,
  TIME_BOXES,
  timeBoxes,
  timeLeftMembers,
  timeLeftParts,
  timeText,
  timeWords,
} from '../../families/time-left.mjs';

const HEADING = '<h2>{{ options.title | text }}</h2>';
const LISTING_PAGE = "'listing/details/' + listing.id";

/** Goes to the results, from wherever somebody is. */
export const GO_SEARCHING = `  protected search(text: string): void {
    const { market } = this.market.configuration();
    void this.router.navigateByUrl(
      marketUrl(market, \`search/results/results?q=\${encodeURIComponent(text)}\`),
    );
  }`;
export const SEARCHING_INJECTS = `  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);`;

/** The first thing people see. */
export function hero(at) {
  const words = (button = 'dsButton size="large"') => `<div class="words">
    <h2>{{ options().title | text }}</h2>
    <p>{{ options().text | text }}</p>
    <a ${button} [coreMarketLink]="options().path">{{ options().link | text }}</a>
  </div>`;
  const WORDS = `h2 { margin: 0; font: 700 clamp(1.875rem, 6cqi, 3.5rem) / 1.1 var(--font-heading); text-wrap: balance; }
p { max-inline-size: 44ch; margin: calc(var(--space) * 4) 0 calc(var(--space) * 6); font-size: 1.125rem; }`;
  const OVER = `.stage { display: grid; min-block-size: min(34rem, 70svh); overflow: hidden; border-radius: var(--radius); }
.stage > * { grid-area: 1 / 1; min-inline-size: 0; }
.words { z-index: 1; align-self: end; padding: calc(var(--space) * 6); background: linear-gradient(transparent, rgb(0 0 0 / 0.72) 45%); color: white; }
@container (width >= 48rem) { .words { padding: calc(var(--space) * 12); } }`;
  return {
    doc: 'The first thing people see: what this market is about, and one way in.',
    options: [
      text('title', 'Heading', 'Find something good'),
      text(
        'text',
        'What it says',
        'New and used, from people nearby and shops you can trust.',
      ),
      text('link', 'Text of the link', 'See what is new'),
      text(
        'path',
        'Where it leads',
        'search/results/results?sort=-publishedAt',
      ),
      text(
        'placeholder',
        'Text in the search field',
        'What are you looking for?',
      ),
      lines('popular', 'What many look for', ['Bikes', 'Sofas', 'Cameras']),
      text('video', 'Address of the video', '/media/demo/hero.mp4'),
    ],
    injects: `${injectStore(at)}
${SEARCHING_INJECTS}
  private readonly session = inject(Session);`,
    members: `  /** The page can do without them, so it doesn't wait. */
  private readonly newest = this.store.list(() => ({ sort: '-publishedAt', pageSize: 4 }));
  protected readonly listings = computed(() =>
    this.newest.hasValue() ? (this.newest.value()?.items ?? []) : [],
  );
  protected readonly person = computed(() => this.session.user()?.name.split(' ')[0] ?? '');

${GO_SEARCHING}`,
    inputs: [
      { name: 'listings', type: 'readonly Listing[]', value: 'listings()' },
      { name: 'person', type: 'string', value: 'person()' },
    ],
    outputs: [{ name: 'searched', type: 'string', call: 'search($event)' }],
    designs: {
      'search first': {
        doc: 'A large search field, for markets where people know what they want.',
        template: `<div class="stage">
  <h2>{{ options().title | text }}</h2>
  <p>{{ options().text | text }}</p>
  <form role="search" (submit)="$event.preventDefault(); searched.emit(field.value())">
    <input #field dsInput type="search" enterkeyhint="search" [attr.aria-label]="options().placeholder | text" [placeholder]="options().placeholder | text" />
    <button type="submit" dsButton size="large"><ds-icon name="search" /> {{ 'Search' | text }}</button>
  </form>
  <ul [attr.aria-label]="'Many look for' | text">
    @for (word of options().popular; track word) {
      <li><a dsLink look="quiet" coreMarketLink="search/results/results" [marketLinkParams]="{ q: word }">{{ word | text }}</a></li>
    }
  </ul>
</div>`,
        styles: `.stage { display: grid; justify-items: center; padding: calc(var(--space) * 12) calc(var(--space) * 4); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 10%, var(--color-surface)); text-align: center; }
${WORDS}
form { display: grid; gap: calc(var(--space) * 2); inline-size: min(100%, 38rem); }
@container (width >= 30rem) { form { grid-template-columns: 1fr auto; } }
${PLAIN_LIST}
ul { display: flex; flex-wrap: wrap; justify-content: center; gap: calc(var(--space) * 5); margin-block-start: calc(var(--space) * 5); }
li a { display: inline-block; padding-block: calc(var(--space) * 2); }`,
      },
      image: {
        doc: 'A large picture of the newest thing there is, with the words on it.',
        template: `<div class="stage">
  @if (listings()[0]?.pictures?.[0]; as picture) {
    <core-media-image priority [picture]="picture" [sizes]="{ phone: '100vw', desktop: '80rem' }" />
  } @else {
    <span class="ground"></span>
  }
  ${words()}
</div>`,
        styles: `${OVER}
.ground { background: var(--color-primary); }
core-media-image { block-size: 100%; }
${WORDS}`,
      },
      video: {
        doc: 'A quiet video behind the words. It stands still for people who asked for less motion.',
        template: `<div class="stage">
  <ds-video ambient cover [src]="options().video" [label]="options().title | text" [playLabel]="'Play' | text" [pauseLabel]="'Pause' | text" [poster]="listings()[0]?.pictures?.[0]?.src" />
  ${words()}
</div>`,
        styles: `${OVER}
${WORDS}`,
      },
      product: {
        doc: 'One thing, large, with its price: for a market that has a star.',
        template: `<div class="stage">
  ${words('dsButton size="large" variant="secondary"')}
  @if (listings()[0]; as listing) {
    <entity-listing-overlay-card [listing]="listing" [link]="${LISTING_PAGE}" />
  }
</div>`,
        styles: `.stage { display: grid; gap: calc(var(--space) * 8); align-items: center; }
@container (width >= 48rem) { .stage { grid-template-columns: 1fr 1fr; } }
${WORDS}`,
      },
      personal: {
        doc: 'Greets people who are signed in, and shows what is new since yesterday.',
        template: `<h2>{{ (person() ? 'Good to see you, {name}' : options().title) | text: { name: person() } }}</h2>
<div class="line">
  <p>{{ options().text | text }}</p>
  <a dsButton [coreMarketLink]="options().path">{{ options().link | text }}</a>
</div>
<ul>
  @for (listing of listings(); track listing.id) {
    <li><entity-listing-minimal-card [listing]="listing" [link]="${LISTING_PAGE}" /></li>
  }
</ul>`,
        styles: `${WORDS}
h2 { font-size: clamp(1.75rem, 4cqi, 2.5rem); }
.line { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: calc(var(--space) * 4); margin-block: calc(var(--space) * 3) calc(var(--space) * 6); }
.line p { margin: 0; }
${PLAIN_LIST}
ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: calc(var(--space) * 4); }
@container (width >= 48rem) { ul { grid-template-columns: repeat(4, minmax(0, 1fr)); } }`,
      },
    },
    skeleton: 'picture',
    mount: {
      seed: seedOf(
        at,
        "{ listings: [listingMother.build({ id: 'demo:7', title: 'Blue tandem' })] }",
      ),
    },
    proof: {
      by: 'Text',
      text: `/New and used, from people nearby/`,
    },
    tests: [
      `  it('goes to the results with what somebody typed', async () => {
    mountHero();

    await userEvent.type(await screen.findByRole('searchbox'), 'road bike{Enter}');

    await expect
      .poll(() => TestBed.inject(Location).path())
      .toBe('/wheels/search/results/results?q=road%20bike');
  });`,
      `  it('greets people by their first name', async () => {
    mountHero({ design: 'personal' });

    TestBed.inject(Session).use({ id: 'demo:1', name: 'Mara Lindqvist', permissions: [] });

    expect(await screen.findByRole('heading', { name: 'Good to see you, Mara' })).toBeInstanceOf(HTMLElement);
  });`,
      `  it.each(['product', 'personal'])('leads to the newest thing as “%s”', async (design) => {
    mountHero({ design });

    const link = await screen.findByRole('link', { name: /Blue tandem/ });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/listing/details/demo:7');
  });`,
    ],
    testing: [`${at.domain}/testing`, 'entities/listing/testing'],
    testFrom: { Location: '@angular/common' },
  };
}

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
  const link = (one, looks, content) =>
    `<a ${looks} [coreMarketLink]="'discovery/categories/category/' + ${one}.id">${content}</a>`;
  return {
    ...base,
    injects: `${base.injects}
${SEARCHING_INJECTS}`,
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
      columns: {
        doc: 'Every category with what belongs to it, all at once.',
        template: `<div class="columns">
  @for (group of groups(); track group.category.id) {
    <section>
      <h3>${link('group.category', 'dsLink look="quiet"', '{{ group.category | categoryTitle }}')}</h3>
      <ul>
        @for (child of group.children; track child.id) {
          <li>${link('child', 'dsLink look="quiet"', '{{ child | categoryTitle }} <small>{{ child.listings | number }}</small>')}</li>
        }
      </ul>
    </section>
  }
</div>`,
        styles: `.columns { columns: 13rem; column-gap: calc(var(--space) * 8); }
section { break-inside: avoid; margin-block-end: calc(var(--space) * 6); }
h3 { margin: 0 0 var(--space); font: 600 1rem / 1.4 var(--font-heading); }
${PLAIN_LIST}
li a { display: block; padding-block: calc(var(--space) * 1.5); }
small { ${MUTED} }`,
      },
      icons: {
        doc: 'Round pictures in a line, to swipe through with a thumb.',
        template: `<ul>
  @for (group of groups(); track group.category.id) {
    <li>${link(
      'group.category',
      '',
      `<ds-image ratio="1" [src]="group.category.picture?.src" alt="" />
      <span>{{ group.category | categoryTitle }}</span>`,
    )}</li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
ul { display: flex; gap: calc(var(--space) * 4); overflow-x: auto; scroll-snap-type: x proximity; }
li { flex: 0 0 5.5rem; scroll-snap-align: start; }
a { display: grid; gap: calc(var(--space) * 2); color: inherit; font-size: 0.875rem; text-align: center; text-decoration: none; }
ds-image { overflow: hidden; border-radius: 50%; }
@media (hover: hover) { a:hover span { text-decoration: underline; } }`,
      },
    },
    skeleton: 'list',
    proof: "'Bikes'",
    tests: [
      `  it('shows what belongs together', async () => {
    mountCategoryMenu({ design: 'columns' });

    const link = await screen.findByRole('link', { name: 'Road bikes 31' });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/discovery/categories/category/demo:2');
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
  const choose = (listing) =>
    `<ds-checkbox [checked]="!leftOut().includes(${listing}.id)" (checkedChange)="toggled.emit(${listing}.id)" [label]="${listing} | listingTitle" />`;
  const total = `<p class="total">{{ 'Together' | text }} <strong>{{ total() | money }}</strong></p>`;
  const add = `<button type="button" dsButton [disabled]="!count()" (click)="added.emit()">{{ 'Put {count} in the bag' | text: { count: count() } }}</button>`;
  return {
    ...base,
    injects: `${base.injects}
  private readonly actions = inject(Actions);`,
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
    members: `  /** The one of the page first. */
  protected readonly together = computed((): readonly Listing[] => {
    const one = this.one.hasValue() ? this.one.value() : undefined;
    if (!one) return [];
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
    for (const { id } of this.chosen()) {
      await this.actions.run({ name: 'bag.add', params: { listingId: id } });
    }
  }`,
    designs: {
      equation: {
        doc: 'Picture plus picture is one price: quick to understand.',
        template: `<ul>
  @for (listing of listings(); track listing.id) {
    <li [class.out]="leftOut().includes(listing.id)">
      <entity-listing-picture [listing]="listing" />
      ${choose('listing')}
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
    <li>${choose('listing')} <span>{{ listing.price | money }}</span></li>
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
      bundle: {
        doc: 'One box with everything in it, like a parcel.',
        template: `<div class="box">
  <div class="pictures">
    @for (listing of listings(); track listing.id) {
      <entity-listing-picture [listing]="listing" [class.out]="leftOut().includes(listing.id)" />
    }
  </div>
  <div class="choices">
    @for (listing of listings(); track listing.id) {
      ${choose('listing')}
    }
  </div>
  <div class="end">
    ${total}
    @if (canBuy()) {
      ${add}
    }
  </div>
</div>`,
        styles: `.box { display: grid; gap: calc(var(--space) * 5); ${BOX} }
.pictures { display: flex; }
.pictures > * { flex: 0 1 8rem; border: 3px solid var(--color-surface); border-radius: var(--radius); overflow: hidden; }
.pictures > * + * { margin-inline-start: calc(var(--space) * -6); }
.out { opacity: 0.4; }
.choices { display: grid; gap: calc(var(--space) * 2); align-content: start; }
.end { display: grid; gap: calc(var(--space) * 3); align-content: center; }
@container (width >= 44rem) { .box { grid-template-columns: auto 1fr auto; align-items: center; } }`,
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
    designs: {
      comparison: {
        doc: 'What matters about each, in columns next to each other.',
        template: `<div class="columns">
  @for (item of listings(); track item.id) {
    <entity-listing-comparison-card [listing]="item" [link]="'listing/details/' + item.id" />
  }
</div>`,
        styles: `.columns { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(13rem, 1fr); gap: calc(var(--space) * 4); overflow-x: auto; }`,
      },
    },
    arrangements: { comparison: 'grid' },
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
  const go = (looks) =>
    `<a ${looks} [coreMarketLink]="'listing/details/' + listing().id">{{ 'Have a look' | text }}</a>`;
  const money = `<p class="price"><strong>{{ listing().price | money }}</strong> @if (listing().previousPrice; as before) { <s>{{ before | money }}</s> }</p>`;
  const off = `<ds-badge tone="danger" variant="solid">{{ '{percent}% off' | text: { percent: saved() } }}</ds-badge>`;
  const PRICE = `.price { margin: 0; }
.price strong { font-size: 1.5rem; }
s { ${MUTED} }`;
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
    ${money}
    ${go('dsButton size="large"')}
  </div>
</div>`,
        styles: `.hero { display: grid; gap: calc(var(--space) * 6); align-items: center; ${BOX} }
@container (width >= 44rem) { .hero { grid-template-columns: 1fr 1fr; } }
.words { display: grid; justify-items: start; gap: calc(var(--space) * 3); }
h3 { margin: 0; font: 600 clamp(1.5rem, 4cqi, 2.25rem) / 1.2 var(--font-heading); }
${PRICE}`,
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
      strip: {
        doc: 'One line across the page, to be seen without taking room.',
        template: `<div class="strip">
  ${off}
  <strong>{{ listing() | listingTitle }}</strong>
  ${money}
  ${go('dsLink')}
</div>`,
        styles: `.strip { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2) calc(var(--space) * 4); padding: calc(var(--space) * 3) calc(var(--space) * 4); border-inline-start: 4px solid var(--color-danger); background: var(--color-surface); }
.price { margin: 0; }
s { ${MUTED} }`,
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
    mountDealOfTheDay();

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
      numbers: {
        doc: 'Days, hours and minutes in boxes.',
        template: `<strong>{{ promotion() | promotionTitle }}</strong>
${timeBoxes()}`,
        styles: `strong { display: block; margin-block-end: calc(var(--space) * 3); }
${TIME_BOXES}`,
      },
      bar: {
        doc: 'A bar that gets shorter the closer the end is.',
        template: `<div class="line"><strong>{{ promotion() | promotionTitle }}</strong> <span>${timeWords()}</span></div>
<ds-progress tone="warning" [label]="promotion() | promotionTitle" [value]="share()" [valueText]="${timeText()}" />`,
        styles: `.line { display: flex; flex-wrap: wrap; justify-content: space-between; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 2); }`,
        members: `  /** What is left of the whole time, in percent. */
  protected readonly share = computed(() => {
    const { startsAt, endsAt } = this.promotion();
    const whole = Date.parse(endsAt) - Date.parse(startsAt);
    return whole > 0 ? Math.min(100, (this.time().milliseconds / whole) * 100) : 0;
  });`,
      },
      'flip clock': {
        doc: 'Like the board at an old station.',
        template: `<strong>{{ promotion() | promotionTitle }}</strong>
${timeBoxes('flip')}`,
        styles: `strong { display: block; margin-block-end: calc(var(--space) * 3); }
${FLIP_CLOCK}`,
      },
    },
    skeleton: 'bar',
    proof: "'Spring sale'",
    tests: [
      `  it('says how long it lasts', async () => {
    mountDealCountdown({ design: 'bar' });

    expect(await screen.findByText('3 days and 0 hours left')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('leads to everything that is reduced', async () => {
    mountDealCountdown();

    const link = await screen.findByRole('link', { name: 'See what is reduced' });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/discovery/deals/deals');
  });`,
    ],
  };
}
