/** Widgets around one listing whose designs have names of their own. */
import { plain, spec } from '../../code.mjs';
import { items, long, number, text } from '../../options.mjs';
import { about, aboutSeller, several } from '../../families/about.mjs';
import { collection } from '../../families/collection.mjs';
import {
  BOX,
  MUTED,
  PLAIN_LIST,
  WITH_HEADING,
  boxes,
} from '../../families/dress.mjs';
import { codeParts } from './code-image.mjs';

const HEADING = '<h2>{{ options.title | text }}</h2>';

/** What the seller wrote. */
export function description(at) {
  const PARAGRAPHS = `  protected readonly paragraphs = computed(() => this.description().split(/\\n+/).filter(Boolean));`;
  const written = `@for (paragraph of paragraphs(); track $index) {
    <p>{{ paragraph }}</p>
  }`;
  const P =
    'p { max-inline-size: 65ch; margin: 0 0 calc(var(--space) * 3); line-height: 1.6; text-wrap: pretty; overflow-wrap: anywhere; }';
  return {
    ...about(at, 'listing', {
      with: `description: ['Bought in spring and looked after ever since.', 'It comes with everything it had when it was new.'].join('\\n\\n')`,
      without: 'description: undefined',
      isEmpty: '!listing.value().description',
      empty: 'The seller hasn’t written anything about it',
    }),
    doc: 'What the seller wrote about it, in their own words.',
    options: [
      text('title', 'Heading', 'About this one'),
      number('lines', 'Lines to show before “Read on”', 5, 2, 20),
      long(
        'delivery',
        'About delivery, in a tab of its own',
        'Sent within two working days, with a number to follow it. Large things come by appointment.',
      ),
      long(
        'returns',
        'About returns, in a tab of its own',
        'Send it back within 14 days, in the state you got it. The money is back a few days later.',
      ),
    ],
    above: HEADING,
    styles: WITH_HEADING,
    inputs: [
      {
        name: 'description',
        type: 'string',
        value: "listing.value().description ?? ''",
      },
    ],
    designs: {
      plain: {
        doc: 'All of it, in lines that are easy to read.',
        template: written,
        styles: P,
        members: PARAGRAPHS,
      },
      expandable: {
        doc: 'The first lines, and the rest when somebody wants to read on.',
        template: `<div class="text" [class.open]="isOpen()" [style.--lines]="options().lines">
  ${written}
</div>
<button type="button" dsButton variant="ghost" size="small" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
  {{ (isOpen() ? 'Show less' : 'Read on') | text }}
</button>`,
        styles: `${P}
.text:not(.open) { overflow: hidden; max-block-size: calc(var(--lines) * 1.6em); mask-image: linear-gradient(black 60%, transparent); }`,
        members: `${PARAGRAPHS}
  protected readonly isOpen = signal(false);`,
      },
      tabs: {
        doc: 'Beside what the market says about delivery and returns.',
        template: `<ds-tabs [label]="options().title | text">
  <ds-tab value="description" [label]="'Description' | text">
    ${written}
  </ds-tab>
  @if (options().delivery) {
    <ds-tab value="delivery" [label]="'Delivery' | text"><p>{{ options().delivery | text }}</p></ds-tab>
  }
  @if (options().returns) {
    <ds-tab value="returns" [label]="'Returns' | text"><p>{{ options().returns | text }}</p></ds-tab>
  }
</ds-tabs>`,
        styles: P,
        members: PARAGRAPHS,
      },
    },
    proof: "'It comes with everything it had when it was new.'",
    tests: [
      `  it('shows the rest when somebody wants to read on', async () => {
    mountDescription({ design: 'expandable' });
    const more = await screen.findByRole('button', { name: 'Read on' });

    await userEvent.click(more);

    await expect.poll(() => more.getAttribute('aria-expanded')).toBe('true');
    expect(more.textContent).toContain('Show less');
  });`,
      `  it('says how it gets to people in a tab of its own', async () => {
    mountDescription({ design: 'tabs', options: { delivery: 'By bicycle, in the afternoon.' } });

    await userEvent.click(await screen.findByRole('tab', { name: 'Delivery' }));

    await expect.poll(() => screen.getByRole('tabpanel').textContent).toContain('By bicycle');
  });`,
    ],
  };
}

const NAMES = `/** What people call the ways to send something. */
const NAMES = {
  email: 'Email',
  sms: 'Text message',
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  facebook: 'Facebook',
} as const;`;

/** The ways to tell somebody else about it. */
export function shareMenu(at) {
  const button = `<button type="button" dsButton variant="secondary" [interactionSharing]="shared()" choice="own-menu" #sharing="interactionSharing" (shared)="isCopied.set($event === 'copied')">
  <ds-icon name="share" /> {{ 'Share' | text }}
</button>`;
  const copied = `<span class="copied" role="status">{{ (isCopied() ? 'Link copied' : '') | text }}</span>`;
  const targets = (
    item,
  ) => `@for (target of sharing.targets(); track target.name) {
      ${item('[href]="target.url" target="_blank" rel="noopener" (click)="sharing.close()"', '{{ names[target.name] | text }}')}
    }`;
  const MEMBERS = `  protected readonly names = NAMES;
  protected readonly isCopied = signal(false);`;
  return {
    ...about(at, 'listing'),
    doc: 'Tells somebody else about this listing.',
    options: [text('text', 'What goes with the link', 'Have a look at this:')],
    parts: codeParts('LinkCode'),
    inputs: [{ name: 'shared', type: 'Shared', value: 'shared()' }],
    injects: `${about(at, 'listing').injects}
  private readonly document = inject(DOCUMENT);
  private readonly texts = inject(Texts);`,
    from: { DOCUMENT: '@angular/core' },
    members: `  protected readonly shared = computed((): Shared => ({
    title: this.listing.value()?.title ?? '',
    text: this.texts.text(this.options.text),
    url: this.document.location.href,
  }));`,
    designs: {
      menu: {
        doc: 'A menu that opens below the button.',
        template: `<div class="around">
  ${button}
  @if (sharing.isMenuOpen()) {
    <ul>
      <li><button type="button" (click)="sharing.copy()"><ds-icon name="copy" /> {{ 'Copy the link' | text }}</button></li>
      ${targets((attributes, name) => `<li><a ${attributes}>${name}</a></li>`)}
    </ul>
  }
  ${copied}
</div>`,
        styles: `${PLAIN_LIST}
.around { position: relative; inline-size: fit-content; }
ul { position: absolute; inset-block-start: calc(100% + var(--space)); z-index: 3; min-inline-size: 14rem; padding: var(--space); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--shadow); }
li > * { display: flex; align-items: center; gap: calc(var(--space) * 2); inline-size: 100%; min-block-size: 44px; padding-inline: calc(var(--space) * 3); border: 0; border-radius: var(--radius); background: none; color: inherit; font: inherit; text-decoration: none; cursor: pointer; }
@media (hover: hover) { li > :hover { background: var(--color-background); } }`,
        before: NAMES,
        members: MEMBERS,
      },
      sheet: {
        doc: 'A sheet from the bottom edge, for thumbs.',
        template: `${button}
${copied}
<ds-bottom-sheet [heading]="'Share' | text" [closeLabel]="'Close' | text" [open]="sharing.isMenuOpen()" (openChange)="$event || sharing.close()">
  <p>{{ shared().title }}</p>
  <div class="tiles">
    ${targets((attributes, name) => `<a ${attributes}>${name}</a>`)}
  </div>
  <button type="button" dsButton wide (click)="sharing.copy()"><ds-icon name="copy" /> {{ 'Copy the link' | text }}</button>
</ds-bottom-sheet>`,
        styles: `p { margin: 0 0 calc(var(--space) * 4); font-weight: 600; }
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr)); gap: calc(var(--space) * 2); margin-block-end: calc(var(--space) * 4); }
.tiles a { display: grid; place-items: center; min-block-size: 4.5rem; border-radius: var(--radius); background: var(--color-background); color: inherit; font-size: 0.875rem; text-decoration: none; }`,
        before: NAMES,
        members: MEMBERS,
      },
      'with a code to scan': {
        doc: 'A code to go on with the phone, beside the link.',
        template: `<div class="code">
  @if (squares(); as all) {
    <svg role="img" [attr.viewBox]="'-2 -2 ' + (all.length + 4) + ' ' + (all.length + 4)" [attr.aria-label]="'Code to open this page on a phone' | text">
      <path [attr.d]="path()" />
    </svg>
  }
  <div>
    <p>{{ 'Scan it to go on with your phone, or show it to somebody.' | text }}</p>
    ${button}
    @if (sharing.isMenuOpen()) {
      <button type="button" dsButton variant="ghost" (click)="sharing.copy()">{{ 'Copy the link' | text }}</button>
    }
    ${copied}
  </div>
</div>`,
        styles: `.code { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 5); }
.code > div { flex: 1 1 12rem; }
svg { inline-size: 9rem; border-radius: var(--radius); background: white; fill: black; shape-rendering: crispEdges; }
p { margin: 0 0 calc(var(--space) * 3); text-wrap: pretty; }`,
        members: `  protected readonly isCopied = signal(false);
  protected readonly squares = computed(() => drawCode(this.shared().url));
  /** One square after the other, each as large as 1. */
  protected readonly path = computed(() =>
    (this.squares() ?? [])
      .flatMap((row, y) => row.map((isDark, x) => (isDark ? \`M\${x} \${y}h1v1h-1z\` : '')))
      .join(''),
  );`,
      },
    },
    skeleton: 'bar',
    proof: { by: 'Role', text: "'button', { name: 'Share' }" },
    tests: [
      `  it('hands the listing over to where somebody sends it', async () => {
    mountShareMenu({ options: { text: 'Is this for you?' } });

    await userEvent.click(await screen.findByRole('button', { name: 'Share' }));

    const email = await screen.findByRole('link', { name: 'Email' });
    expect(email.getAttribute('href')).toContain(\`subject=\${encodeURIComponent(listing.title)}\`);
    expect(email.getAttribute('href')).toContain('Is%20this%20for%20you%3F');
  });`,
      `  it('says that the link was copied', async () => {
    const user = userEvent.setup();
    mountShareMenu({ design: 'sheet' });
    await user.click(await screen.findByRole('button', { name: 'Share' }));

    await user.click(await screen.findByRole('button', { name: 'Copy the link' }));

    expect(await screen.findByText('Link copied')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('draws a code for the phone', async () => {
    mountShareMenu({ design: 'with-a-code-to-scan' });

    const code = await screen.findByRole('img', { name: 'Code to open this page on a phone' });
    expect(code.querySelector('path')?.getAttribute('d')).toMatch(/^M0 0h1v1h-1z/);
  });`,
    ],
  };
}

const stars = (value, size = '') =>
  `<ds-rating${size} [value]="${value}" [label]="'{rating} out of 5 stars' | text: { rating: ${value} }" />`;

/** What all reviews say together. */
export function ratingSummary(at) {
  const COUNT = `{{ '{count} reviews' | text: { count: summary().total } }}`;
  const base = several(at, 'review', {
    request: `{ filters: { ...(this.listingId && { listingId: this.listingId }), status: 'published' }, pageSize: 100 }`,
    empty: 'Nobody has reviewed this yet',
    seed: `{ reviews: [
    reviewMother.build({ id: 'demo:1', status: 'published', rating: 5, text: 'Great quality, and well packed.' }),
    reviewMother.build({ id: 'demo:2', status: 'published', rating: 4, text: 'Good quality for the price.' }),
    reviewMother.build({ id: 'demo:3', status: 'published', rating: 2, text: 'The parcel took three weeks.' }),
  ] }`,
  });
  const BARS = `ul { display: grid; gap: calc(var(--space) * 2); }
li { display: grid; grid-template-columns: minmax(3rem, auto) 1fr minmax(2.5rem, auto); align-items: center; gap: calc(var(--space) * 3); font-variant-numeric: tabular-nums; }`;
  return {
    ...base,
    doc: 'How good buyers find it, all of them together.',
    injects: `${base.injects}
  private readonly listingId = this.widget.context['listingId'];`,
    options: [
      text('title', 'Heading', 'What buyers say'),
      items(
        'topics',
        'Topics, with the words that belong to them',
        'RatingSummaryTopic',
        { name: 'text', words: 'lines' },
        [
          ['Quality', ['quality', 'solid', 'broke', 'material']],
          ['Delivery', ['deliver', 'parcel', 'packed', 'arrived']],
          ['Price', ['price', 'cheap', 'expensive', 'worth']],
        ],
        { about: 'Something people write about, and how to recognize it.' },
      ),
    ],
    above: HEADING,
    styles: WITH_HEADING,
    inputs: [
      { name: 'summary', type: 'RatingSummaryOfReviews', value: 'summary()' },
      {
        name: 'topics',
        type: 'readonly RatingSummaryOfTopic[]',
        value: 'topics()',
      },
    ],
    members: `  protected readonly summary = computed(() =>
    summarizeRatings(this.reviews.hasValue() ? (this.reviews.value()?.items ?? []) : []),
  );
  protected readonly topics = computed(() =>
    rateTopics(
      this.reviews.hasValue() ? (this.reviews.value()?.items ?? []) : [],
      this.options.topics,
    ),
  );`,
    parts: [
      plain(
        'RatingSummaryOfReviews',
        `/** All reviews in a few numbers. */
export interface RatingSummaryOfReviews {
  /** With one digit, such as 4.3. */
  readonly average: number;
  readonly total: number;
  /** From five stars down to one. */
  readonly rows: readonly { readonly stars: number; readonly count: number }[];
}

export interface RatingSummaryOfTopic {
  readonly name: string;
  readonly average: number;
  readonly count: number;
}

type Rated = Pick<Review, 'rating' | 'text'>;

const averageOf = (reviews: readonly Rated[]) =>
  reviews.length
    ? Math.round((reviews.reduce((sum, { rating }) => sum + rating, 0) / reviews.length) * 10) / 10
    : 0;

export function summarizeRatings(reviews: readonly Rated[]): RatingSummaryOfReviews {
  return {
    average: averageOf(reviews),
    total: reviews.length,
    rows: [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: reviews.filter(({ rating }) => Math.round(rating) === stars).length,
    })),
  };
}

/** A topic is rated by the reviews that use one of its words. */
export function rateTopics(
  reviews: readonly Rated[],
  topics: readonly { readonly name: string; readonly words: readonly string[] }[],
): readonly RatingSummaryOfTopic[] {
  return topics
    .map(({ name, words }) => {
      const about = reviews.filter(({ text }) => words.some((word) => text.toLowerCase().includes(word)));
      return { name, average: averageOf(about), count: about.length };
    })
    .filter(({ count }) => count);
}
`,
        { isPrivate: true },
      ),
      spec(
        'RatingSummaryOfReviews',
        `const reviews = [
  { rating: 5, text: 'Solid, and worth the price' },
  { rating: 4, text: 'Arrived early' },
  { rating: 4, text: 'A fair price' },
];

describe(summarizeRatings, () => {
  it('is the average with one digit', () => {
    expect(summarizeRatings(reviews)).toMatchObject({ average: 4.3, total: 3 });
  });

  it('counts how many gave how many stars', () => {
    expect(summarizeRatings(reviews).rows.map(({ count }) => count)).toEqual([1, 2, 0, 0, 0]);
  });
});

describe(rateTopics, () => {
  it('goes by the words people use, and leaves out what nobody wrote about', () => {
    const topics = [
      { name: 'Price', words: ['price'] },
      { name: 'Noise', words: ['loud', 'quiet'] },
    ];

    expect(rateTopics(reviews, topics)).toEqual([{ name: 'Price', average: 4.5, count: 2 }]);
  });
});
`,
      ),
    ],
    designs: {
      stars: {
        doc: 'The average, in stars and in words.',
        template: `<p>
  <strong>{{ summary().average | number }}</strong>
  ${stars('summary().average')}
  <a dsLink look="quiet" coreMarketLink="listing/reviews">${COUNT}</a>
</p>`,
        styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); margin: 0; }
strong { font: 700 2.5rem / 1 var(--font-heading); }`,
      },
      breakdown: {
        doc: 'How many gave how many stars.',
        template: `<div class="both">
  <p><strong>{{ summary().average | number }}</strong> ${stars('summary().average')} <span>${COUNT}</span></p>
  <ul>
    @for (row of summary().rows; track row.stars) {
      <li>
        <span>{{ '{count} stars' | text: { count: row.stars } }}</span>
        <ds-progress [label]="'{count} stars' | text: { count: row.stars }" [value]="row.count" [max]="summary().total" />
        <span>{{ row.count | number }}</span>
      </li>
    }
  </ul>
</div>`,
        styles: `${PLAIN_LIST}
.both { display: grid; gap: calc(var(--space) * 5); }
@container (width >= 34rem) { .both { grid-template-columns: auto 1fr; } }
p { display: grid; justify-items: start; align-content: center; gap: var(--space); margin: 0; }
strong { font: 700 3rem / 1 var(--font-heading); }
p span { ${MUTED} }
${BARS}`,
      },
      'by topic': {
        doc: 'What people write about, and how content they are with it.',
        template: `<p>${stars('summary().average')} <span>${COUNT}</span></p>
<ul>
  @for (topic of topics(); track topic.name) {
    <li>
      <span>{{ topic.name | text }}</span>
      <ds-meter [hideText]="true" [label]="topic.name | text" [value]="topic.average" [max]="5" [low]="3" [high]="4" [optimum]="5" />
      <span>{{ topic.average | number }}</span>
    </li>
  } @empty {
    <li class="none">{{ 'Nobody has written more about it yet' | text }}</li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
p { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 3); margin: 0 0 calc(var(--space) * 4); }
${BARS}
.none { display: block; }`,
      },
    },
    skeleton: 'bar',
    proof: "'3 reviews'",
    tests: [
      `  it('rates a topic by who wrote about it', async () => {
    mountRatingSummary({ design: 'by-topic' });

    const topics = await screen.findAllByRole('listitem');
    expect(topics.map(({ textContent }) => textContent?.replace(/\\s+/g, ' ').trim())).toEqual([
      expect.stringMatching(/^Quality.*4\\.5$/),
      expect.stringMatching(/^Delivery.*3\\.5$/),
      expect.stringMatching(/^Price.*4$/),
    ]);
  });`,
    ],
  };
}

/** Reviews one by one. */
export const reviewList = collection({
  entity: 'review',
  doc: 'What buyers write about it.',
  title: 'Reviews',
  empty: 'Nobody has reviewed this yet',
  of: 'listing',
  filters: "status: 'published'",
  with: "status: 'published', writtenAt: '2026-02-01T10:00:00Z'",
  sort: '-writtenAt',
  count: 6,
  all: { path: 'listing/reviews', label: 'Read all reviews' },
  arrangements: {
    cards: 'cards',
    compact: 'compact rows',
    'with photos': 'list',
  },
  designs: {
    'with photos': {
      doc: 'What buyers photographed, large beside what they write.',
      template: `<ul>
  @for (item of reviews(); track item.id) {
    <li>
      @if (item.pictures[0]; as picture) {
        <core-media-image ratio="1" [picture]="picture" [sizes]="{ phone: '100vw', desktop: '16rem' }" />
      }
      <div>
        <h3>{{ item | reviewTitle }}</h3>
        ${stars('item.rating')}
        <p>{{ item.text }}</p>
        <small>{{ item.authorName }}</small>
      </div>
    </li>
  }
</ul>`,
      styles: `${PLAIN_LIST}
ul { display: grid; gap: calc(var(--space) * 6); }
li { display: grid; gap: calc(var(--space) * 4); }
@container (width >= 32rem) { li { grid-template-columns: 14rem 1fr; align-items: center; } }
core-media-image { overflow: hidden; border-radius: var(--radius); }
h3 { margin: 0 0 var(--space); font: 600 1.125rem var(--font-heading); }
p { margin: calc(var(--space) * 2) 0; }
small { ${MUTED} }`,
    },
  },
});

/** Who is behind a listing. */
export function sellerCard(at) {
  const base = aboutSeller(at, {
    with: "status: 'active', name: 'Harbour & Pine', rating: 4.8",
  });
  const avatar = (size) =>
    `<ds-avatar size="${size}" [name]="seller() | sellerTitle" [image]="seller().logo?.src ?? ''" />`;
  const name = `<a dsLink [coreMarketLink]="'listing/sellers/' + seller().id">{{ seller() | sellerTitle }}</a>`;
  const rating = `<span class="rating">${stars('seller().rating')} {{ '{count} reviews' | text: { count: seller().reviews } }}</span>`;
  const checked = `@if (seller().verified) {
      <ds-badge tone="success"><ds-icon name="shield" [size]="14" /> {{ 'Checked by us' | text }}</ds-badge>
    }`;
  const answers = `{{ 'Usually answers within {hours} hours' | text: { hours: seller().answersWithin } }}`;
  const write = (looks) => `@if (canWrite()) {
    <button type="button" dsButton ${looks} (click)="asked.emit()">{{ 'Write a message' | text }}</button>
  }`;
  const facts = `<dl>
    <div><dt>{{ 'Sales' | text }}</dt><dd>{{ seller().sales | number }}</dd></div>
    <div><dt>{{ 'Here since' | text }}</dt><dd>{{ seller().joinedAt | date }}</dd></div>
    <div><dt>{{ 'Where' | text }}</dt><dd>{{ seller().city }}</dd></div>
  </dl>`;
  const FACTS = `dl { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2) calc(var(--space) * 6); margin: 0; }
dt { ${MUTED} font-size: 0.8125rem; }
dd { margin: 0; font-weight: 600; }`;
  const NAME = `a { font: 600 1.125rem var(--font-heading); }
.rating { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); ${MUTED} font-size: 0.875rem; }`;
  return {
    ...base,
    doc: 'Who sells it, what others think of them, and a way to write to them.',
    injects: `${base.injects}
  private readonly actions = inject(Actions);`,
    options: [
      text('title', 'Heading for the design with a map', 'Meet the seller'),
    ],
    inputs: [
      ...base.inputs,
      { name: 'canWrite', type: 'boolean', value: 'canWrite()' },
      { name: 'place', type: 'MapPlace | undefined', value: 'place()' },
    ],
    outputs: [{ name: 'asked', call: 'write()' }],
    members: `  protected readonly canWrite = computed(() => this.actions.isAvailable('message.start'));
  /** Where the listing is, which is as close as sellers want it. */
  protected readonly place = computed((): MapPlace | undefined => {
    const listing = this.offered.hasValue() ? this.offered.value() : undefined;
    return listing && { id: listing.id, label: listing.location.city, coordinates: listing.location.coordinates };
  });

  protected write(): void {
    const params = { sellerId: this.sellerId() ?? '', listingId: this.widget.context['listingId'] ?? '' };
    void this.actions.run({ name: 'message.start', params });
  }`,
    designs: {
      compact: {
        doc: 'Name and stars on one line.',
        template: `<div class="line">
  ${avatar('medium')}
  <div>${name} ${rating}</div>
  ${write('variant="ghost" size="small"')}
</div>`,
        styles: `.line { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: calc(var(--space) * 3); }
${NAME}`,
      },
      detailed: {
        doc: 'Everything that makes somebody trustworthy, in a box.',
        template: `<article>
  <div class="head">
    ${avatar('large')}
    <div>${name} ${rating}</div>
    ${checked}
  </div>
  @if (seller().about; as about) {
    <p>{{ about }}</p>
  }
  ${facts}
  <p class="answers"><ds-icon name="clock" [size]="16" /> ${answers}</p>
  ${write('wide variant="secondary"')}
</article>`,
        styles: `article { display: grid; gap: calc(var(--space) * 4); ${BOX} }
.head { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); }
.head > div { flex: 1 1 9rem; }
p { margin: 0; text-wrap: pretty; }
.answers { ${MUTED} }
${FACTS}
${NAME}`,
      },
      banner: {
        doc: 'Their own picture across the whole width, with the name on top.',
        template: `<article>
  @if (seller().cover; as cover) {
    <ds-image [src]="cover.src" alt="" />
  }
  <div class="words">
    ${avatar('large')}
    <div>${name} ${rating}</div>
    ${write('')}
  </div>
</article>`,
        styles: `article { overflow: hidden; border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--shadow); }
ds-image { display: block; block-size: 9rem; }
.words { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 4); padding: calc(var(--space) * 5); }
.words > div { flex: 1 1 10rem; }
ds-image + .words ds-avatar { margin-block-start: calc(var(--space) * -12); }
${NAME}`,
      },
      'with map': {
        doc: 'With a map, for sellers people visit.',
        template: `<h2>{{ options().title | text }}</h2>
<div class="both">
  <div class="words">
    ${avatar('large')}
    ${name}
    ${rating}
    ${facts}
    ${write('')}
  </div>
  @if (place(); as place) {
    <core-map [label]="'Where to find them' | text" [places]="[place]" />
  }
</div>`,
        styles: `h2 { margin: 0 0 calc(var(--space) * 4); font: 600 1.375rem var(--font-heading); }
.both { ${boxes('17rem')} }
.words { display: grid; justify-items: start; align-content: start; gap: calc(var(--space) * 3); }
core-map { display: block; min-block-size: 16rem; }
${FACTS}
${NAME}`,
      },
    },
    mount: {
      ...base.mount,
      providers: ['provideActionsFake()'],
    },
    skeleton: 'row',
    proof: "'Harbour & Pine'",
    tests: [
      `  it('starts a message about this listing', async () => {
    mountSellerCard();

    await userEvent.click(await screen.findByRole('button', { name: 'Write a message' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'message.start', params: { sellerId: 'demo:1', listingId: 'demo:2' } },
    ]);
  });`,
      `  it('leads to everything about them', async () => {
    mountSellerCard({ design: 'detailed' });

    const link = await screen.findByRole('link', { name: 'Harbour & Pine' });
    await expect.poll(() => link.getAttribute('href')).toBe('/wheels/listing/sellers/demo:1');
  });`,
    ],
  };
}

const VARIANTS = [
  'Colour=Moss #6b7d4f; Size=M | 4 | 1',
  'Colour=Moss #6b7d4f; Size=L | 0 | 1',
  'Colour=Sand #d8c3a5; Size=M | 2 | 2',
  'Colour=Sand #d8c3a5; Size=L | 7 | 2',
  'Colour=Ink #26313f; Size=M | 3 | 3',
];

/** Sizes, colours and versions of one thing. */
export function variantPicker(at) {
  const base = about(at, 'listing', {
    with: `attributes: { variants: ${JSON.stringify(VARIANTS)} }`,
    without: 'attributes: {}',
    isEmpty: '!variants().length',
    empty: 'There is only one version of this',
  });
  const around = (
    inside,
  ) => `<div [interactionPickingVariant]="variants()" #picker="interactionPickingVariant" [picked]="picked()" (pickedChange)="chosen.emit($event)">
  ${inside}
</div>`;
  const each = (
    inside,
  ) => `@for (option of picker.options(); track option.name) {
    <div class="option" role="group" [attr.aria-label]="option.name | text">
      <p>{{ option.name | text }}: <strong>{{ picked()[option.name] | text }}</strong></p>
      <div class="values">
        @for (value of option.values; track value.value) {
          ${inside}
        }
      </div>
    </div>
  }`;
  const VALUES = `.option { margin-block-end: calc(var(--space) * 4); }
p { margin: 0 0 calc(var(--space) * 2); }
.values { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }`;
  const SOLD_OUT = `[data-state='sold-out'] { opacity: 0.55; text-decoration: line-through; }`;
  const pill = `<button class="pill" [interactionVariantOption]="option.name" [value]="value.value">{{ value.value | text }}</button>`;
  const PILL = `.pill { min-inline-size: 44px; min-block-size: 44px; padding-inline: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: inherit; font: inherit; cursor: pointer; }
.pill[aria-pressed='true'] { border-color: var(--color-primary); background: var(--color-primary); color: var(--color-on-primary); }
${SOLD_OUT}`;
  return {
    ...base,
    doc: 'Sizes, colours and versions. What somebody picks goes into the address, so the bag and a shared link know it.',
    injects: `${base.injects}
  private readonly router = inject(Router);`,
    options: [text('title', 'Heading', 'Choose yours')],
    above: HEADING,
    styles: `${WITH_HEADING}
.left { margin: calc(var(--space) * 2) 0 0; ${MUTED} }`,
    inputs: [
      {
        name: 'variants',
        type: 'readonly VariantPickerVariant[]',
        value: 'variants()',
      },
      { name: 'picked', type: 'Picked', value: 'picked()' },
      {
        name: 'pictures',
        type: 'readonly Picture[]',
        value: 'listing.value().pictures',
      },
    ],
    outputs: [{ name: 'chosen', type: 'Picked', call: 'pick($event)' }],
    parts: [
      plain(
        'VariantPickerVariant',
        `/** One version somebody can buy. */
export interface VariantPickerVariant extends Variant {
  readonly left: number;
  /** By value: the colour to show for it, when it has one. */
  readonly colors: Readonly<Record<string, string>>;
}

const COLOR = /\\s*(#[\\da-f]{6})$/i;

/** \`Colour=Moss #6b7d4f; Size=M | 4 | 1\`: what it is, how many are left, and its picture. */
export function readVariant([told = '', left = '0', picture = '']: readonly string[]): VariantPickerVariant {
  const pairs = told.split(';').map((pair) => pair.split('=').map((part) => part.trim()));
  const nameOf = (value = '') => value.replace(COLOR, '');
  const options = Object.fromEntries(pairs.map(([name, value]) => [name, nameOf(value)]));
  return {
    id: Object.values(options).join('-').toLowerCase().replaceAll(' ', '-'),
    options,
    left: Number(left),
    isAvailable: Number(left) > 0,
    ...(picture && { image: Number(picture) - 1 }),
    colors: Object.fromEntries(
      pairs.flatMap(([, value = '']) => {
        const color = COLOR.exec(value)?.[1];
        return color ? [[nameOf(value), color]] : [];
      }),
    ),
  };
}
`,
        { isPrivate: true },
      ),
      spec(
        'VariantPickerVariant',
        `describe(readVariant, () => {
  it('knows what it is, how it looks and how many there are', () => {
    expect(readVariant(['Colour=Moss #6b7d4f; Size=M', '4', '2'])).toEqual({
      id: 'moss-m',
      options: { Colour: 'Moss', Size: 'M' },
      left: 4,
      isAvailable: true,
      image: 1,
      colors: { Moss: '#6b7d4f' },
    });
  });

  it('is sold out when nobody says how many there are', () => {
    expect(readVariant(['Size=M']).isAvailable).toBe(false);
  });
});
`,
      ),
    ],
    members: `  protected readonly variants = computed(() =>
    this.listing.hasValue() ? rowsIn(this.listing.value()?.attributes['variants']).map(readVariant) : [],
  );
  /** The one from the address, or the first one that can be bought. */
  protected readonly picked = linkedSignal((): Picked => {
    const variants = this.variants();
    const asked = this.router.parseUrl(this.router.url).queryParams['variant'];
    const start = variants.find(({ id }) => id === asked) ?? variants.find(({ isAvailable }) => isAvailable);
    return start?.options ?? {};
  });
  protected readonly variant = computed(() =>
    this.variants().find(({ options }) =>
      Object.entries(options).every(([name, value]) => this.picked()[name] === value),
    ),
  );

  protected pick(picked: Picked): void {
    this.picked.set(picked);
    const address = this.router.parseUrl(this.router.url);
    address.queryParams = { ...address.queryParams, variant: this.variant()?.id };
    void this.router.navigateByUrl(address, { replaceUrl: true, scroll: 'manual' });
  }`,
    wrapDesigns: (inside) => `${inside}
<p class="left" role="status">
  @if (variant(); as one) {
    {{ (one.isAvailable ? '{count} left' : 'Sold out') | text: { count: one.left } }}
  } @else {
    {{ 'Choose the rest too' | text }}
  }
</p>`,
    designs: {
      swatches: {
        doc: 'Round colours to press, and buttons for everything without a colour.',
        template: around(
          each(`@if (colors()[value.value]; as color) {
            <button class="swatch" [interactionVariantOption]="option.name" [value]="value.value" [attr.aria-label]="value.value | text" [style.background]="color"></button>
          } @else {
            ${pill}
          }`),
        ),
        styles: `${VALUES}
${PILL}
.swatch { inline-size: 44px; block-size: 44px; border: 3px solid var(--color-surface); border-radius: 50%; box-shadow: 0 0 0 1px var(--color-border); cursor: pointer; }
.swatch[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--color-primary); }`,
        members: `  protected readonly colors = computed((): Readonly<Record<string, string>> =>
    Object.assign({}, ...this.variants().map(({ colors }) => colors)),
  );`,
      },
      dropdown: {
        doc: 'A list for each option, for many versions in little room.',
        template: around(`@for (option of picker.options(); track option.name) {
    <label>
      {{ option.name | text }}
      <select dsSelect [value]="picked()[option.name]" (valueChange)="picker.pick(option.name, $event)">
        @for (value of option.values; track value.value) {
          <option [value]="value.value">{{ value.value | text }}{{ (value.state === 'sold-out' ? ' – sold out' : '') | text }}</option>
        }
      </select>
    </label>
  }`),
        styles: `label { display: grid; gap: var(--space); max-inline-size: 20rem; margin-block-end: calc(var(--space) * 3); font-weight: 600; }`,
      },
      images: {
        doc: 'What the first option changes as pictures, everything else as buttons.',
        template: around(
          each(`@if (pictureOf(option.name, value.value); as picture) {
            <button class="picture" [interactionVariantOption]="option.name" [value]="value.value">
              <core-media-image ratio="1" [picture]="picture" [sizes]="{ phone: '25vw', desktop: '6rem' }" />
              <span>{{ value.value | text }}</span>
            </button>
          } @else {
            ${pill}
          }`),
        ),
        styles: `${VALUES}
${PILL}
.picture { inline-size: 5.5rem; padding: 0; overflow: hidden; border: 2px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: inherit; font: 0.8125rem var(--font-body); cursor: pointer; }
.picture[aria-pressed='true'] { border-color: var(--color-primary); }
.picture span { display: block; padding: var(--space); }`,
        members: `  /** Only the first option has pictures: a size looks like every other. */
  protected pictureOf(name: string, value: string): Picture | undefined {
    const variants = this.variants();
    const [first] = Object.keys(variants[0].options);
    const image = variants.find(({ options }) => options[name] === value)?.image;
    return name === first && image !== undefined ? this.pictures()[image] : undefined;
  }`,
      },
      matrix: {
        doc: 'A table of everything that goes together, to see at once what is left.',
        template: `<ds-table-container [label]="options().title | text">
  <table dsTable compact>
    <thead>
      <tr>
        <th scope="col">{{ rows().name | text }}</th>
        @for (column of columns().values; track column) {
          <th scope="col">{{ column | text }}</th>
        }
      </tr>
    </thead>
    <tbody>
      @for (row of rows().values; track row) {
        <tr>
          <th scope="row">{{ row | text }}</th>
          @for (column of columns().values; track column) {
            <td>
              @if (find(row, column); as one) {
                <button type="button" [attr.aria-pressed]="isPicked(one)" [attr.aria-label]="row + ' ' + column" (click)="chosen.emit(one.options)">{{ one.left | number }}</button>
              } @else {
                –
              }
            </td>
          }
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
        styles: `th[scope='row'] { text-align: start; }
button { min-inline-size: 44px; min-block-size: 44px; border: 1px solid var(--color-border); border-radius: var(--radius); background: none; color: inherit; font: inherit; cursor: pointer; }
[aria-pressed='true'] { border-color: var(--color-primary); background: var(--color-primary); color: var(--color-on-primary); }`,
        members: `  protected readonly rows = computed(() => this.optionAt(0));
  protected readonly columns = computed(() => this.optionAt(1));

  protected find(row: string, column: string): VariantPickerVariant | undefined {
    const [first, second] = [this.rows().name, this.columns().name];
    return this.variants().find(({ options }) => options[first] === row && (!second || options[second] === column));
  }

  protected isPicked({ options }: VariantPickerVariant): boolean {
    return Object.entries(options).every(([name, value]) => this.picked()[name] === value);
  }

  private optionAt(index: number) {
    const name = Object.keys(this.variants()[0].options)[index] ?? '';
    const values = new Set(this.variants().map(({ options }) => options[name] ?? ''));
    return { name, values: [...values] };
  }`,
      },
      buttons: {
        doc: 'Every value as a button, the quickest way for few of them.',
        template: around(each(pill)),
        styles: `${VALUES}
${PILL}`,
      },
    },
    skeleton: 'form',
    proof: "'4 left'",
    tests: [
      `  it('puts what somebody picks into the address', async () => {
    mountVariantPicker({ design: 'buttons' });

    await userEvent.click(await screen.findByRole('button', { name: 'Ink' }));

    expect(await screen.findByText('3 left')).toBeInstanceOf(HTMLElement);
    await expect.poll(() => TestBed.inject(Router).url).toContain('variant=ink-m');
  });`,
      `  it('says what is sold out, and lets people look at it', async () => {
    mountVariantPicker({ design: 'matrix' });

    await userEvent.click(await screen.findByRole('button', { name: 'Moss L' }));

    expect(await screen.findByText('Sold out')).toBeInstanceOf(HTMLElement);
  });`,
    ],
  };
}

variantPicker.attributes = [
  {
    name: 'variants',
    label: 'Versions',
    type: 'tags',
    example: VARIANTS,
    help: 'One per line: Colour=Moss #6b7d4f; Size=M | how many are left | number of its picture',
  },
];
