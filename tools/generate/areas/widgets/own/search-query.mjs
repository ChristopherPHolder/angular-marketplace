/** Widgets to say what one is looking for. They lead to the results, from any page. */
import { plain, spec } from '../../code.mjs';
import { number, text } from '../../options.mjs';
import { injectStore, seedOf, several } from '../../families/about.mjs';
import { BOX, MUTED, PLAIN_LIST, WITH_HEADING } from '../../families/dress.mjs';
import { searching } from './search-results.mjs';

const HEADING = '<h2>{{ options.title | text }}</h2>';

/** The words in the address, on every page. */
const TEXT = `  private readonly params = toSignal(inject(ActivatedRoute).queryParams, { requireSync: true });
  protected readonly text = computed(() => fromSearchParams(this.params()).text);`;
const SUGGESTIONS = `  protected readonly typed = linkedSignal(() => this.text());
  private readonly found = suggestionsFor(this.typed);
  protected readonly suggestions = computed(() => (this.found.hasValue() ? (this.found.value() ?? []) : []));`;
const GO = `  private readonly market = inject(MarketStore);
  private readonly router = inject(Router);
  private readonly recent = inject(RecentSearches);`;
const RESULTS = 'search/results/results';

const FIELD = `<input #field dsInput interactionSearching [attr.list]="list" [value]="text()" [current]="text()" [attr.aria-label]="options().placeholder | text" [placeholder]="options().placeholder | text" (searched)="typed.emit($event)" (opened)="opened.emit()" />
  <datalist [id]="list">
    @for (suggestion of suggestions(); track suggestion) {
      <option [value]="suggestion"></option>
    }
  </datalist>`;
const LIST = `  protected readonly list = inject(UniqueIds).next('search-suggestions');`;
const SUBMIT = `<button type="submit" dsButton><ds-icon name="search" /> {{ 'Search' | text }}</button>`;
const form = (inside, asked) =>
  `<form role="search" (submit)="$event.preventDefault(); searched.emit(${asked})">
  ${inside}
</form>`;

/** The field most visits start with. */
export function searchBar(at) {
  const base = several(at, 'category', {
    request:
      "{ sort: 'position', filters: { status: 'visible' }, pageSize: 40 }",
    seed: "{ categories: [categoryMother.build({ id: 'demo:3', name: 'Bikes', status: 'visible' })] }",
  });
  return {
    ...base,
    doc: 'Where people say what they are looking for, from any page.',
    options: [
      text('placeholder', 'Text in the field', 'What are you looking for?'),
    ],
    // The field works without them, so it doesn't wait.
    resources: [],
    injects: `${injectStore(at)}
${GO}`,
    before: `/** What somebody asked for. Without words it is everything there is. */
export interface Asked {
  readonly text: string;
  readonly filters?: FilterValues;
  readonly days?: DayRange | null;
}`,
    inputs: [
      { name: 'text', type: 'string', value: 'text()' },
      {
        name: 'suggestions',
        type: 'readonly string[]',
        value: 'suggestions()',
      },
      {
        name: 'categories',
        type: 'readonly SelectOption[]',
        value: 'categories()',
      },
    ],
    outputs: [
      { name: 'typed', type: 'string', call: 'typed.set($event)' },
      { name: 'searched', type: 'Asked', call: 'search($event)' },
      { name: 'opened', call: 'isOpen.set(true)' },
    ],
    members: `${TEXT}
${SUGGESTIONS}
  private readonly sorted = this.store.list(() => ({ sort: 'position', filters: { status: 'visible' }, pageSize: 40 }));
  protected readonly categories = computed((): readonly SelectOption[] =>
    (this.sorted.hasValue() ? (this.sorted.value()?.items ?? []) : []).map(({ id, name }) => ({ value: id, label: name })),
  );
  protected readonly isOpen = signal(false);
  protected readonly recentTexts = this.recent.texts;

  protected search({ text, filters = {}, days }: Asked): void {
    this.isOpen.set(false);
    this.recent.remember(text);
    const { market } = this.market.configuration();
    void this.router.navigate([marketUrl(market, '${RESULTS}')], {
      queryParams: { ...toSearchParams({ ...EMPTY_QUERY, text, filters }), ...days },
    });
  }`,
    below: `<ds-dialog size="large" [(open)]="isOpen" [heading]="'Search' | text" [closeLabel]="'Close' | text">
  <${at.prefix}-search-panel [placeholder]="options.placeholder" [suggestions]="suggestions()" [recent]="recentTexts()" (typed)="typed.set($event)" (searched)="search({ text: $event })" />
</ds-dialog>`,
    parts: [
      {
        kind: 'component',
        folder: true,
        isPrivate: true,
        name: 'SearchPanel',
        doc: 'The search with the whole screen to itself: the field, what others look for, and what somebody looked for before.',
        template: `<form role="search" (submit)="$event.preventDefault(); searched.emit(field.value())">
  <input #field dsInput interactionSearching inFullScreen [attr.aria-label]="placeholder() | text" [placeholder]="placeholder() | text" (searched)="typed.emit($event)" />
  ${SUBMIT}
</form>
<ul [attr.aria-label]="(suggestions().length ? 'Suggestions' : 'You looked for') | text">
  @for (word of suggestions().length ? suggestions() : recent(); track word) {
    <li>
      <button type="button" (click)="searched.emit(word)"><ds-icon [name]="suggestions().length ? 'search' : 'clock'" /> {{ word }}</button>
    </li>
  }
</ul>`,
        styles: `form { display: grid; grid-template-columns: 1fr auto; gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 4); }
${PLAIN_LIST}
ul { min-block-size: 16rem; }
li button { display: flex; align-items: center; gap: calc(var(--space) * 3); inline-size: 100%; min-block-size: 48px; border: 0; border-block-end: 1px solid var(--color-border); background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }`,
        members: `  readonly placeholder = input.required<string>();
  readonly suggestions = input.required<readonly string[]>();
  readonly recent = input.required<readonly string[]>();
  readonly typed = output<string>();
  readonly searched = output<string>();`,
      },
    ],
    skeleton: 'bar',
    styles: ':host { display: block; container-type: inline-size; }',
    designs: {
      simple: {
        doc: 'One field and one button.',
        template: form(
          `${FIELD}
  ${SUBMIT}`,
          '{ text: field.value() }',
        ),
        styles:
          'form { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: calc(var(--space) * 2); }',
        members: LIST,
      },
      'with category': {
        doc: 'The field, and where to look.',
        template: form(
          `<select #category dsSelect [options]="categories()" [placeholder]="'Everywhere' | text" [attr.aria-label]="'Category' | text"></select>
  ${FIELD}
  ${SUBMIT}`,
          '{ text: field.value(), filters: category.value() ? { categoryId: [category.value()] } : {} }',
        ),
        styles: `form { display: grid; gap: calc(var(--space) * 2); }
@container (width >= 40rem) { form { grid-template-columns: 12rem minmax(0, 1fr) auto; } }`,
        members: LIST,
      },
      'with place and dates': {
        doc: 'What, where and when, for things people stay in, rent or visit.',
        template: form(
          `<label><span>{{ 'What' | text }}</span>${FIELD}</label>
  <label><span>{{ 'Where' | text }}</span><input #place dsInput autocomplete="address-level2" [placeholder]="'Anywhere' | text" /></label>
  <div><span aria-hidden="true">{{ 'When' | text }}</span><ds-date-range-picker [(value)]="days" [earliest]="today" [language]="language" [label]="'When' | text" [fromLabel]="'From' | text" [toLabel]="'Until' | text" [openLabel]="'Open the calendar' | text" [previousLabel]="'Previous month' | text" [nextLabel]="'Next month' | text" /></div>
  ${SUBMIT}`,
          "{ text: (field.value() + ' ' + place.value).trim(), days: days() }",
        ),
        styles: `form { display: grid; gap: calc(var(--space) * 3); align-items: end; ${BOX} }
label, div { display: grid; gap: var(--space); }
span { font-size: 0.875rem; font-weight: 600; }
@container (width >= 60rem) { form { grid-template-columns: minmax(0, 2fr) minmax(0, 1.5fr) auto auto; } }`,
        members: `${LIST}
  protected readonly language = inject(MarketStore).configuration().language;
  protected readonly today = toDay(new Date());
  protected readonly days = signal<DayRange | null>(null);`,
      },
      segmented: {
        doc: 'First how somebody wants to buy, then what.',
        template: form(
          `<ds-segmented-control [(value)]="mode" [label]="'How do you want to buy?' | text">
    @for (one of modes; track one.value) {
      <ds-segmented-option [value]="one.value" [label]="one.label | text" />
    }
  </ds-segmented-control>
  <div>
    ${FIELD}
    ${SUBMIT}
  </div>`,
          '{ text: field.value(), filters: mode() ? { saleMode: [mode()] } : {} }',
        ),
        styles: `form { display: grid; justify-items: start; gap: calc(var(--space) * 3); }
div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: calc(var(--space) * 2); inline-size: 100%; }`,
        members: `${LIST}
  protected readonly modes = MODES;
  protected readonly mode = signal('');`,
        before: `const MODES = [
  { value: '', label: 'Everything' },
  { value: 'fixed-price', label: 'Buy' },
  { value: 'auction', label: 'Auctions' },
  { value: 'rental', label: 'Rent' },
];`,
      },
      overlay: {
        doc: 'Looks like a field, and opens the search with the whole screen to itself.',
        template: `<button type="button" aria-haspopup="dialog" (click)="opened.emit()">
  <ds-icon name="search" /> <span>{{ text() || (options().placeholder | text) }}</span>
</button>`,
        styles: `button { display: flex; align-items: center; gap: calc(var(--space) * 3); inline-size: 100%; min-block-size: 52px; padding-inline: calc(var(--space) * 5); border: 1px solid var(--color-border); border-radius: 99px; background: var(--color-surface); ${MUTED} font: inherit; text-align: start; cursor: text; }`,
      },
      conversational: {
        doc: 'A sentence with gaps, for people who don’t think in filters.',
        template: form(
          `<p>
    {{ 'I’m looking for' | text }}
    <input #field dsInput [value]="text()" [attr.aria-label]="options().placeholder | text" [placeholder]="'something nice' | text" />
    {{ 'in' | text }}
    <select #category dsSelect [options]="categories()" [placeholder]="'any category' | text" [attr.aria-label]="'Category' | text"></select>
    {{ 'for at most' | text }}
    <input #most dsInput type="number" inputmode="decimal" min="0" [attr.aria-label]="'Highest price' | text" [placeholder]="'any price' | text" />
  </p>
  ${SUBMIT.replace("'Search'", "'Show me'")}`,
          'asked(field.value(), category.value(), most.value())',
        ),
        styles: `p { margin: 0 0 calc(var(--space) * 5); font: 500 clamp(1.25rem, 4cqi, 1.875rem) / 2 var(--font-heading); }
input, select { display: inline-block; inline-size: auto; max-inline-size: 100%; font: inherit; }
input[type='number'] { inline-size: 8em; }`,
        members: `  /** Whatever somebody left open isn’t asked for. */
  protected asked(text: string, category: string, most: string): Asked {
    return {
      text,
      filters: {
        ...(category && { categoryId: [category] }),
        ...(most && { price: { max: Number(most) } }),
      },
    };
  }`,
      },
    },
    mount: {
      seed: base.mount.seed,
      providers: ['provideApiClientFake()'],
      arrange: `const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/suggestions', ['Road bike', 'Road bike helmet']);`,
      returns: 'api',
    },
    proof: undefined,
    testing: [
      ...base.testing,
      'core/interactions/testing',
      'search/query/data-access',
    ],
    tests: [
      `  it('leads to the results, and remembers the words', async () => {
    mountSearchBar();

    await userEvent.type(await screen.findByLabelText('What are you looking for?'), 'road bike{Enter}');

    await expect.poll(() => TestBed.inject(Router).url).toBe('/wheels/search/results/results?q=road%20bike');
    expect(TestBed.inject(RecentSearches).texts()).toEqual(['road bike']);
  });`,
      `  it('suggests what others look for', async () => {
    mountSearchBar();

    await userEvent.type(await screen.findByLabelText('What are you looking for?'), 'roa');

    await expect
      .poll(() => [...document.querySelectorAll('option')].map(({ value }) => value))
      .toContain('Road bike helmet');
  });`,
      `  it('looks in one category only', async () => {
    mountSearchBar({ design: 'with-category' });
    await screen.findByRole('option', { name: 'Bikes' });

    await userEvent.selectOptions(screen.getByLabelText('Category'), 'Bikes');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    await expect.poll(() => TestBed.inject(Router).url).toContain('f.categoryId=demo:3');
  });`,
      `  it('goes by how somebody wants to buy', async () => {
    mountSearchBar({ design: 'segmented' });

    await userEvent.click(await screen.findByRole('radio', { name: 'Auctions' }));
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    await expect.poll(() => TestBed.inject(Router).url).toContain('f.saleMode=auction');
  });`,
      `  it('reads a sentence', async () => {
    mountSearchBar({ design: 'conversational' });

    await userEvent.type(await screen.findByLabelText('What are you looking for?'), 'a lamp');
    await userEvent.type(screen.getByLabelText('Highest price'), '40');
    await userEvent.click(screen.getByRole('button', { name: 'Show me' }));

    await expect.poll(() => TestBed.inject(Router).url).toContain('q=a%20lamp&f.price=..40');
  });`,
      `  it('looks for a place as well', async () => {
    mountSearchBar({ design: 'with-place-and-dates' });

    await userEvent.type(await screen.findByLabelText('Where'), 'Eastmere');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    await expect.poll(() => TestBed.inject(Router).url).toContain('q=Eastmere');
  });`,
      `  it('opens the search with the whole screen to itself', async () => {
    mountSearchBar({ design: 'overlay' });

    await userEvent.click(await screen.findByRole('button', { name: 'What are you looking for?' }));

    expect(await screen.findByRole('dialog', { name: 'Search' })).toBeInstanceOf(HTMLElement);
  });`,
    ],
  };
}

/** What others look for that begins like it, or most of all. */
export function suggestions(at) {
  const base = several(at, 'category', {
    request:
      "this.text() ? { text: this.text(), pageSize: this.options.count } : { sort: '-listings', filters: { status: 'visible' }, pageSize: this.options.count }",
    seed: '{ categories }',
    empty: 'Nothing comes to mind right now',
    fixtures: `const categories = [
  categoryMother.build({ id: 'demo:1', name: 'Bikes', status: 'visible', listings: 48 }),
  categoryMother.build({ id: 'demo:2', name: 'Parts', status: 'visible', listings: 31 }),
];`,
  });
  const word = `<a dsLink look="quiet" coreMarketLink="${RESULTS}" [marketLinkParams]="{ q: word }"><ds-icon name="search" [size]="16" /> {{ word }}</a>`;
  const category = `<a dsLink look="quiet" [coreMarketLink]="'discovery/categories/category/' + category.id">{{ category | categoryTitle }}</a>`;
  return {
    ...base,
    doc: 'What to look for next: what others search that begins like it, and where most is happening.',
    options: [
      text('title', 'Heading', 'You could also look for'),
      number('count', 'How many of each', 6, 1, 20),
    ],
    above: HEADING,
    styles: WITH_HEADING,
    injects: `${base.injects}
${TEXT}`,
    members: `  private readonly found = suggestionsFor(this.text);
  protected readonly words = computed(() => (this.found.hasValue() ? (this.found.value() ?? []) : []));`,
    inputs: [
      { name: 'words', type: 'readonly string[]', value: 'words()' },
      ...base.inputs,
    ],
    designs: {
      text: {
        doc: 'Only the words, below each other.',
        template: `<ul>
  @for (word of words(); track word) {
    <li>${word}</li>
  }
  @for (category of categories(); track category.id) {
    <li>${category}</li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
a { display: flex; align-items: center; gap: calc(var(--space) * 2); min-block-size: 44px; }`,
      },
      'with images': {
        doc: 'With pictures, for people who recognise faster than they read.',
        template: `<ul class="pictures">
  @for (category of categories(); track category.id) {
    <li><entity-category-tile [category]="category" [link]="'discovery/categories/category/' + category.id" /></li>
  }
</ul>
<ul class="words">
  @for (word of words(); track word) {
    <li>${word}</li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
.pictures { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(45%, 9rem), 1fr)); gap: calc(var(--space) * 3); }
.words { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 4); margin-block-start: calc(var(--space) * 4); }`,
      },
      grouped: {
        doc: 'Words and categories apart from each other.',
        template: `<div class="groups">
  @if (words().length) {
    <section>
      <h3>{{ 'Searches' | text }}</h3>
      <ul>
        @for (word of words(); track word) {
          <li>${word}</li>
        }
      </ul>
    </section>
  }
  <section>
    <h3>{{ 'Categories' | text }}</h3>
    <ul>
      @for (category of categories(); track category.id) {
        <li>${category} <small>{{ category.listings | number }}</small></li>
      }
    </ul>
  </section>
</div>`,
        styles: `${PLAIN_LIST}
.groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); gap: calc(var(--space) * 6); }
h3 { margin: 0 0 calc(var(--space) * 2); font-size: 0.875rem; ${MUTED} }
li { padding-block: calc(var(--space) * 1.5); }
small { ${MUTED} }`,
      },
      trending: {
        doc: 'What most people are after, as a ranking.',
        template: `<ol>
  @for (category of categories(); track category.id; let place = $index) {
    <li><span aria-hidden="true">{{ place + 1 }}</span> ${category} <ds-icon name="trend-up" [size]="16" /></li>
  }
</ol>`,
        styles: `${PLAIN_LIST}
li { display: flex; align-items: baseline; gap: calc(var(--space) * 3); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }
li span { inline-size: 1.5em; font: 700 1.25rem / 1 var(--font-heading); color: var(--color-primary); }
ds-icon { margin-inline-start: auto; color: var(--color-success); }`,
      },
    },
    mount: {
      ...base.mount,
      providers: ['provideApiClientFake()'],
      arrange: `TestBed.inject(ApiClientFake).onGet('markets/wheels/suggestions', ['Road bike', 'Road bike helmet']);`,
    },
    proof: "'Bikes'",
    tests: [
      `  it('offers what others search that begins like it', async () => {
    mountSuggestions();
    expect(screen.queryByText('Road bike')).toBeNull();

    await TestBed.inject(Router).navigateByUrl('/?q=road');

    const link = await screen.findByRole('link', { name: 'Road bike' });
    expect(link.getAttribute('href')).toBe('/wheels/search/results/results?q=Road%20bike');
  });`,
    ],
  };
}

/** What somebody looked for lately. */
export function recentSearches(at) {
  const link = `<a dsLink look="quiet" coreMarketLink="${RESULTS}" [marketLinkParams]="{ q: text }">{{ text }}</a>`;
  const forget = `<button type="button" dsButton iconOnly variant="ghost" size="small" [attr.aria-label]="'Forget {what}' | text: { what: text }" (click)="forgotten.emit(text)"><ds-icon name="close" [size]="16" /></button>`;
  const clear = `<button type="button" dsButton variant="ghost" size="small" (click)="cleared.emit()">{{ 'Forget all of them' | text }}</button>`;
  return {
    doc: 'What somebody looked for lately, to go on from there. It stays in their browser.',
    options: [text('title', 'Heading', 'You looked for')],
    above: HEADING,
    styles: WITH_HEADING,
    resources: [
      {
        name: 'recent',
        call: 'inject(RecentSearches)',
        has: 'recent',
        isEmpty: '!recent.texts().length',
        empty: 'What you look for shows up here',
      },
    ],
    inputs: [
      { name: 'texts', type: 'readonly string[]', value: 'recent.texts()' },
    ],
    outputs: [
      { name: 'forgotten', type: 'string', call: 'recent.forget($event)' },
      { name: 'cleared', call: 'recent.clear()' },
    ],
    skeleton: 'bar',
    designs: {
      full: {
        doc: 'Line by line, each with a way to forget it.',
        template: `<ul>
  @for (text of texts(); track text) {
    <li><ds-icon name="clock" [size]="18" /> ${link} ${forget}</li>
  }
</ul>
${clear}`,
        styles: `${PLAIN_LIST}
li { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: calc(var(--space) * 3); min-block-size: 44px; border-block-end: 1px solid var(--color-border); }
ds-icon { ${MUTED} }`,
      },
      chips: {
        doc: 'Small and round, to throw away one by one.',
        template: `<ds-chip-group [label]="options().title | text">
  @for (text of texts(); track text) {
    <ds-chip [removeLabel]="'Forget {what}' | text: { what: text }" (removed)="forgotten.emit(text)">${link}</ds-chip>
  }
</ds-chip-group>`,
      },
      sentence: {
        doc: 'The last one as a question, for the top of a page.',
        template: `<p>
  {{ 'Still looking for' | text }}
  <a dsLink coreMarketLink="${RESULTS}" [marketLinkParams]="{ q: texts()[0] }">{{ texts()[0] }}</a>?
</p>`,
        styles: 'p { margin: 0; font-size: 1.125rem; }',
      },
    },
    mount: {
      seed: seedOf(at, '{}'),
      arrange: `const recent = TestBed.inject(RecentSearches);
    ['blue lamp', 'road bike'].forEach((text) => recent.remember(text));`,
      returns: 'recent',
    },
    proof: "'road bike'",
    testing: ['search/query/testing', 'search/query/data-access'],
    tests: [
      `  it('leads back to the same results', async () => {
    mountRecentSearches();

    const link = await screen.findByRole('link', { name: 'blue lamp' });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/search/results/results?q=blue%20lamp');
  });`,
      `  it.each(['full', 'chips'])('forgets one as “%s”', async (design) => {
    mountRecentSearches({ design });

    await userEvent.click(await screen.findByRole('button', { name: 'Forget blue lamp' }));

    await expect.poll(() => screen.queryByText('blue lamp')).toBeNull();
    expect(screen.getByText('road bike')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('disappears once everything is forgotten', async () => {
    mountRecentSearches();

    await userEvent.click(await screen.findByRole('button', { name: 'Forget all of them' }));

    const words = await screen.findByText('What you look for shows up here');
    await expect.poll(() => words.closest('[hidden]')).toBeInstanceOf(HTMLElement);
  });`,
    ],
  };
}

/** Did you mean …? */
export function spellingCorrection(at) {
  const base = searching(at);
  const link = `<a dsLink coreMarketLink="${RESULTS}" [marketLinkParams]="{ q: better() }">{{ better() }}</a>`;
  const words = `{{ options().question | text }} ${link}?`;
  return {
    ...base,
    doc: 'Offers the word somebody probably meant, when theirs finds nothing.',
    options: [text('question', 'Words before the better one', 'Did you mean')],
    resources: [
      {
        name: 'search',
        call: 'injectSearch<unknown>()',
        has: 'better()',
      },
    ],
    host: `{ '[hidden]': '!better()', role: 'status' }`,
    styles: `:host { display: block; }
:host([hidden]) { display: none; }`,
    inputs: [
      { name: 'better', type: 'string', value: "better() ?? ''" },
      { name: 'asked', type: 'string', value: 'search.query().text' },
    ],
    members: `  /** Whatever starts the same way. Most people get the first letters right. */
  private readonly found = suggestionsFor(() =>
    this.search.result()?.total === 0 ? this.search.query().text.slice(0, SURE) : '',
  );
  protected readonly better = computed(() =>
    this.found.hasValue() ? closestTo(this.search.query().text, this.found.value() ?? []) : undefined,
  );`,
    before: 'const SURE = 2;',
    parts: [
      plain(
        'ClosestTo',
        `/** Share of the letters that may be wrong. */
const TOLERANCE = 0.4;

/** The one that takes the fewest changes, or none when all of them mean something else. */
export function closestTo(text: string, words: readonly string[]): string | undefined {
  const typed = text.trim().toLowerCase();
  const [closest] = words
    .map((word) => ({ word, changes: changesBetween(typed, word.toLowerCase()) }))
    .filter(({ word, changes }) => changes > 0 && changes <= word.length * TOLERANCE)
    .sort((one, other) => one.changes - other.changes);
  return closest?.word;
}

/** How many letters to add, remove or replace. */
function changesBetween(one: string, other: string): number {
  let before = Array.from({ length: other.length + 1 }, (_, index) => index);
  for (let row = 1; row <= one.length; row++) {
    const now = [row];
    for (let column = 1; column <= other.length; column++) {
      const isSame = one[row - 1] === other[column - 1];
      now.push(Math.min(before[column] + 1, now[column - 1] + 1, before[column - 1] + (isSame ? 0 : 1)));
    }
    before = now;
  }
  return before[other.length];
}
`,
        { isPrivate: true },
      ),
      spec(
        'ClosestTo',
        `describe(closestTo, () => {
  it.each([
    ['bycicle', 'Bicycle'],
    ['bicicle', 'Bicycle'],
    ['bikes', 'Bike'],
  ])('knows what “%s” should be', (typed, meant) => {
    expect(closestTo(typed, ['Bakery', 'Bicycle', 'Bike'])).toBe(meant);
  });

  it('says nothing when everything else is something else', () => {
    expect(closestTo('zeppelin', ['Bicycle', 'Bike'])).toBeUndefined();
  });

  it('doesn’t correct what is right', () => {
    expect(closestTo('bike', ['Bike'])).toBeUndefined();
  });
});
`,
      ),
    ],
    designs: {
      full: {
        doc: 'The question, and what was looked for.',
        template: `<h2>${words}</h2>
<p>{{ 'Nothing was found for “{what}”.' | text: { what: asked() } }}</p>`,
        styles: `h2, p { margin: 0; }
h2 { font: 600 1.25rem / 1.4 var(--font-heading); }
p { ${MUTED} }`,
      },
      bar: {
        doc: 'A line across the page, above the results.',
        template: `<p><ds-icon name="info" /> ${words}</p>`,
        styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); margin: 0; padding: calc(var(--space) * 3) calc(var(--space) * 4); background: color-mix(in srgb, var(--color-primary) 10%, var(--color-surface)); }`,
      },
      card: {
        doc: 'A box with a button, for thumbs.',
        template: `<div>
  <p>{{ 'Nothing was found for “{what}”.' | text: { what: asked() } }}</p>
  <a dsButton variant="secondary" coreMarketLink="${RESULTS}" [marketLinkParams]="{ q: better() }">{{ 'Look for {what}' | text: { what: better() } }}</a>
</div>`,
        styles: `div { display: grid; justify-items: start; gap: calc(var(--space) * 3); ${BOX} }
p { margin: 0; }`,
      },
    },
    mount: {
      seed: seedOf(at, '{}'),
      providers: ['provideApiClientFake()'],
      isAsync: true,
      arrange: `const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/search', createSearchResult([]));
    api.onGet('markets/wheels/suggestions', ['Bicycle', 'Bakery']);
    await TestBed.inject(Router).navigateByUrl('/?q=bycicle');`,
      returns: 'api',
    },
    proof: { text: '/Bicycle/' },
    tests: [
      `  it('leads to the results for the right word', async () => {
    await mountSpellingCorrection();

    const link = await screen.findByRole('link', { name: 'Bicycle' });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/search/results/results?q=Bicycle');
  });`,
      `  it('says nothing when something was found', async () => {
    const api = await mountSpellingCorrection();
    api.onGet('markets/wheels/search', createSearchResult([{ id: 'demo:1' }]));

    await TestBed.inject(Router).navigateByUrl('/?q=bakrey');

    await expect.poll(() => screen.queryByRole('link')).toBeNull();
  });`,
    ],
  };
}
