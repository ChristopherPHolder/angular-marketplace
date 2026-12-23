/** `blocks/social-proof`: what others say and do here. Only what they really said and did. */
import {
  block,
  image,
  linked,
  load,
  words,
} from '../families/block.mjs';
import { plain } from '../code.mjs';
import { number, text } from '../options.mjs';

const STARS = (one, more = '') =>
  `<ds-rating [value]="${one}" [label]="'{stars} of 5 stars' | text: { stars: (${one} | number) }"${more} />`;

const testimonials = block((at, { heading, to }) => {
  const loaded = load(at, {
    review: {
      request:
        "{ filters: { status: 'published', rating: `${this.options.least}..5` }, sort: '-writtenAt', pageSize: this.options.count }",
      empty: 'Nobody wrote a review yet',
      with: "status: 'published', rating: 5",
    },
  });
  const about = (one) =>
    `<a [coreMarketLink]="'listing/details/' + ${one}.listingId">{{ ${one}.listingName }}</a>`;
  // Who only sees good reviews should know that there are others.
  const chosen = `@if (options().least > 1) {
  <p class="chosen">[[The newest with {stars} stars or more|stars: options().least]]</p>
}`;
  const CHOSEN =
    '.chosen { margin: s(4) 0 0; color: var(--color-text-muted); font: 400 0.8125rem var(--font-body); }';
  return {
    ...loaded,
    doc: 'What people wrote about what they bought, in their own words.',
    options: [
      ...words({ title: 'In their words' }),
      number('count', 'How many', 6, 1, 12),
      number('least', 'With at least so many stars', 4, 1, 5),
    ],
    proof: 'reviewMother.list(1)[0].authorName',
    tests: [
      `  it('says which reviews it shows, because it doesn’t show all of them', async () => {
    mount${at.name}();

    expect(await screen.findByText('The newest with 4 stars or more')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('leaves out what people didn’t like when a market wants that', async () => {
    mount${at.name}({ seed: { reviews: [reviewMother.build({ rating: 2, text: 'It never arrived', status: 'published' })] } });

    expect(await screen.findByText('Nobody wrote a review yet')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('It never arrived')).toBeNull();
  });`,
    ],
    designs: {
      wall: {
        doc: 'Many at once, each as long as somebody wrote it, like notes on a wall.',
        template: `${heading()}
<ul>
  @for (review of reviews(); track review.id) {
    <li>
      ${STARS('review.rating')}
      <blockquote>{{ review.text }}</blockquote>
      <p><b>{{ review.authorName }}</b> ${about('review')}</p>
    </li>
  }
</ul>
${chosen}`,
        styles: `blocks-block-heading { margin-block-end: s(5); color: var(--color-text); }
ul { columns: 17rem 3; column-gap: s(4); margin: 0; padding: 0; list-style: none; }
li { display: grid; gap: s(3); break-inside: avoid; margin-block-end: s(4); padding: s(5); border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); }
li:nth-child(4n + 2) { background: var(--color-primary); color: var(--color-on-primary); --color-text: var(--color-on-primary); --color-warning: var(--color-on-primary); }
blockquote { margin: 0; font: 400 1rem / 1.55 var(--font-body); overflow-wrap: anywhere; }
li:nth-child(4n + 2) blockquote { font: 600 1.375rem / 1.35 var(--font-heading); }
p { margin: 0; font: 400 0.875rem / 1.4 var(--font-body); }
b { display: block; }
a { color: inherit; }
${linked()}
${CHOSEN}`,
      },
      single: {
        doc: 'One at a time, large enough to be the only thing on the page. Faces lead to the others.',
        template: `${heading(' centred')}
<div class="stage" dsTurns #turns="turns" [count]="reviews().length" role="region" [attr.aria-label]="(options().title || 'Reviews') | text">
  @for (review of reviews(); track review.id) {
    <figure [class.on]="$index === turns.at()" [attr.inert]="$index === turns.at() ? null : ''">
      ${STARS('review.rating')}
      <blockquote>{{ review.text }}</blockquote>
      <figcaption><b>{{ review.authorName }}</b> ${about('review')}</figcaption>
    </figure>
  }
  @if (reviews().length > 1) {
    <ul>
      @for (review of reviews(); track review.id) {
        <li>
          <button type="button" [attr.aria-label]="'What {name} wrote' | text: { name: review.authorName }" [attr.aria-current]="$index === turns.at()" (click)="turns.at.set($index)">
            <ds-avatar [name]="review.authorName" />
          </button>
        </li>
      }
    </ul>
  }
</div>
<div class="note">${chosen}</div>`,
        styles: `.stage { display: grid; justify-items: center; gap: s(6); padding-block: s(6); color: var(--color-text); }
blocks-block-heading { color: var(--color-text-muted); --heading-size: 1rem; }
figure { grid-area: 1 / 1; display: grid; align-content: center; justify-items: center; gap: s(5); max-inline-size: 48rem; margin: 0; text-align: center; opacity: 0; translate: 0 s(3); transition: opacity var(--motion), translate var(--motion), visibility var(--motion); visibility: hidden; }
figure.on { opacity: 1; translate: none; visibility: visible; }
blockquote { margin: 0; font: 600 clamp(1.375rem, 1rem + 2.4cqi, 2.5rem) / 1.3 var(--font-heading); letter-spacing: -0.01em; text-wrap: balance; overflow-wrap: anywhere; }
blockquote::before { content: open-quote; }
blockquote::after { content: close-quote; }
figcaption { font: 400 1rem / 1.5 var(--font-body); }
b { display: block; }
a { color: var(--color-text-muted); }
${linked()}
ul { grid-row: 2; display: flex; flex-wrap: wrap; justify-content: center; gap: s(2); margin: 0; padding: 0; list-style: none; }
button { display: block; padding: 3px; border: 2px solid transparent; border-radius: 50%; background: none; cursor: pointer; opacity: 0.6; transition: opacity var(--motion); }
button[aria-current='true'] { border-color: var(--color-primary); opacity: 1; }
button:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; opacity: 1; }
@media (hover: hover) { button:hover { opacity: 1; } }
.note { text-align: center; }
${CHOSEN}`,
      },
    },
  };
});

const ratingBar = block((at) => {
  const loaded = load(at, {
    review: {
      request:
        "{ filters: { status: 'published' }, sort: '-writtenAt', pageSize: 100 }",
      empty: 'Nobody wrote a review yet',
      with: "status: 'published', rating: 4",
    },
  });
  return {
    ...loaded,
    doc: 'How people rated what they bought here, in one line. It counts the newest reviews, good and bad.',
    options: [text('link', 'Where all reviews are', '')],
    proof: "'4 of 5'",
    tests: [
      `  it('counts everybody, also who was not happy', async () => {
    const [first, second] = reviewMother.list(2);
    mount${at.name}({ seed: { reviews: [{ ...first, status: 'published', rating: 5 }, { ...second, status: 'published', rating: 2 }] } });

    expect(await screen.findByText('3.5 of 5')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('from 2 reviews')).toBeInstanceOf(HTMLElement);
  });`,
    ],
    members: `  protected readonly average = computed(() =>
    averageRating(this.reviews.hasValue() ? (this.reviews.value()?.items ?? []) : []),
  );`,
    inputs: [
      ...loaded.inputs,
      { name: 'total', type: 'number', value: 'reviews.value().total' },
      { name: 'average', type: 'number', value: 'average() ?? 0' },
    ],
    designs: {
      one: {
        template: `<div class="bar">
  <p class="stars">
    <ds-rating [value]="average()" [label]="'{stars} of 5 stars' | text: { stars: (average() | number) }" />
    <strong>[[{stars} of 5|stars: (average() | number)]]</strong>
  </p>
  <p>
    @if (total() > reviews().length) {
      [[from the {count} newest of {total} reviews|count: (reviews().length | number), total: (total() | number)]]
    } @else {
      [[from {total} reviews|total: (total() | number)]]
    }
  </p>
  @if (reviews()[0]; as latest) {
    <p class="latest">[[{name} about {thing}|name: latest.authorName, thing: latest.listingName]]: <q>{{ latest.title || latest.text }}</q></p>
  }
  @if (options().link) {
    <a dsLink [coreMarketLink]="options().link">[[All reviews]]</a>
  }
</div>`,
        styles: `.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: s(1) s(5); padding: s(3) s(4); border-block: 1px solid var(--color-border); color: var(--color-text); font: 400 0.9375rem / 1.4 var(--font-body); }
p { margin: 0; }
.stars { display: flex; align-items: center; gap: s(2); }
strong { font-size: 1.125rem; }
.latest { flex: 0 1 auto; min-inline-size: 0; overflow: hidden; color: var(--color-text-muted); text-overflow: ellipsis; white-space: nowrap; }
@narrow { .latest { flex-basis: 100%; text-align: center; } }`,
      },
    },
  };
});

const NEWS = plain(
  'News',
  `/** Something that happened: a new thing, or a review when it has an author. */
export interface News {
  readonly id: string;
  readonly listingId: string;
  readonly name: string;
  readonly picture?: Picture;
  readonly city?: string;
  readonly author?: string;
  readonly stars?: number;
}`,
  { isPrivate: true },
);

const activityTicker = block((at) => {
  const loaded = load(at, {
    listing: {
      optional: true,
      request:
        "{ filters: { status: 'live' }, sort: '-publishedAt', pageSize: 8 }",
      with: "status: 'live'",
    },
    review: {
      optional: true,
      request:
        "{ filters: { status: 'published' }, sort: '-writtenAt', pageSize: 8 }",
      with: "status: 'published'",
    },
  });
  return {
    ...loaded,
    doc: 'What just happened here, moving past: new things and new reviews. Nothing is made up.',
    skeleton: 'bar',
    options: [
      text('title', 'What it is about', 'Just now'),
      number('seconds', 'Seconds for one round', 60, 20, 180),
    ],
    proof: 'new RegExp(reviewMother.list(1)[0].authorName)',
    tests: [
      `  it('leads to what it talks about', async () => {
    mount${at.name}();

    const [listing] = listingMother.list(1);
    const [link] = await screen.findAllByRole('link', { name: new RegExp(listing.title) });
    expect(link).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
  });`,
      `  it('is not there while nothing happened', async () => {
    mount${at.name}({ seed: { listings: [], reviews: [] } });

    await expect.poll(() => screen.queryByText('Just now')).toBeNull();
  });`,
    ],
    members: `${loaded.members}

  /** New things and new reviews in turn, so neither hides the other. */
  protected readonly news = computed((): readonly News[] => {
    const added = this.listings().map((listing): News => ({
      id: 'new-' + listing.id,
      listingId: listing.id,
      name: listingTitle(listing),
      picture: listing.pictures[0],
      city: listing.location.city,
    }));
    const said = this.reviews().map((review): News => ({
      id: review.id,
      listingId: review.listingId,
      name: review.listingName,
      author: review.authorName,
      stars: review.rating,
    }));
    return Array.from({ length: Math.max(added.length, said.length) }, (_, index) =>
      [added[index], said[index]].filter((one) => !!one),
    ).flat();
  });`,
    inputs: [{ name: 'news', type: 'readonly News[]', value: 'news()' }],
    parts: [NEWS],
    designs: {
      one: {
        template: `@if (news().length) {
  <div class="ticker">
    @if (options().title) {
      <strong>{{ options().title | text }}</strong>
    }
    <ds-marquee [seconds]="options().seconds" [label]="(options().title || 'New here') | text" [pauseLabel]="'Pause' | text" [playLabel]="'Play' | text">
      <ng-template>
        @for (one of news(); track one.id) {
          <a [coreMarketLink]="'listing/details/' + one.listingId">
            @if (one.author) {
              <b>[[{name} gave {stars} stars|name: one.author, stars: one.stars ?? 0]]</b> {{ one.name }}
            } @else {
              ${image('one.picture', '2rem', '2rem', ' ratio="1"')}
              <b>[[New from {city}|city: one.city ?? '']]</b> {{ one.name }}
            }
          </a>
        }
      </ng-template>
    </ds-marquee>
  </div>
}`,
        styles: `.ticker { display: flex; align-items: center; gap: s(3); padding: s(1.5) s(3); background: var(--color-text); color: var(--color-background); font: 400 0.875rem var(--font-body); --color-text-muted: currentcolor; }
strong { flex: none; padding: s(1) s(2.5); border-radius: 99px; background: var(--color-primary); color: var(--color-on-primary); font-size: 0.75rem; }
ds-marquee { flex: 1; min-inline-size: 0; }
a { display: flex; align-items: center; gap: s(2); min-block-size: 32px; color: inherit; text-decoration: none; white-space: nowrap; }
core-media-image { inline-size: 1.75rem; overflow: hidden; border-radius: 50%; }
a:focus-visible { outline: 2px solid currentcolor; outline-offset: -2px; }
@media (hover: hover) { a:hover { text-decoration: underline; } }
@media (pointer: coarse) { a { min-block-size: 44px; } }`,
      },
    },
  };
});

export const SOCIAL_PROOF = {
  testimonials,
  'rating-bar': ratingBar,
  'activity-ticker': activityTicker,
};
