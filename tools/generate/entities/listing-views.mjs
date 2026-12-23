/**
 * The cards only listings have. What a flat or a ticket needs beside its name
 * comes from the attributes the market shows on cards, not from a card of its own.
 * `$$` is the listing. `TITLE` becomes its name, which is the link of the card.
 */
const PRICE = {
  code: `protected readonly price = computed(() => listingPrice(this.listing()));`,
  uses: ['listingPrice'],
  from: `import { PriceLabel } from '@marketplace/entities/price/ui';`,
  declares: ['PriceLabel'],
};
const TYPE = {
  code: `private readonly market = inject(MarketStore);
  /** Unknown when the market no longer sells this type. */
  protected readonly type = computed(
    () => this.market.configuration().catalog[this.listing().type],
  );`,
  core: ['inject'],
  from: `import { CardAttributes } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';`,
  declares: ['CardAttributes'],
};

const PICTURE = (more = '') =>
  `<entity-listing-picture [listing]="$$"${more ? ` ${more}` : ''} />`;
const PRICE_LABEL = (name = 'price') =>
  `<entity-price-label class="${name}" [price]="price()" />`;
const ATTRIBUTES = (limit) => `@if (type(); as listingType) {
  <core-card-attributes [type]="listingType" [values]="$$.attributes" [limit]="${limit}" />
}`;
const CITY = `<span class="muted"><ds-icon name="map-pin" [size]="16" /> {{ $$.location.city }}</span>`;
const RATING = `@if ($$.rating; as rating) {
  <ds-rating
    [value]="rating"
    [label]="'{rating} out of 5 stars' | text: { rating }"
    [valueText]="rating | number"
  >
    <span class="muted">({{ $$.reviews | number }})</span>
  </ds-rating>
}`;
const ACTIONS = `<div class="actions"><ng-content select="[slot=actions]" /></div>`;

const BOX = `:host { position: relative; display: grid; align-content: start; overflow: clip; border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); container-type: inline-size; color: var(--color-text); font: 400 0.9375rem / 1.45 var(--font-body); }`;
const BODY = `.body { display: grid; align-content: start; gap: calc(var(--space) * 2); min-inline-size: 0; padding: calc(var(--space) * 4); }`;
const TITLE_STYLE = `.title { font: 600 1.0625rem / 1.3 var(--font-heading); overflow-wrap: anywhere; }`;
const PRICE_STYLE = `.price { font: 700 1.25rem / 1.2 var(--font-heading); }`;
const MUTED = `.muted { color: var(--color-text-muted); }`;
/** Above the link that covers the card. */
const ACTION_STYLE = `.actions { position: relative; z-index: 2; display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
.actions:empty { display: none; }`;
const TEXT_STYLE = `.text { display: -webkit-box; overflow: hidden; margin: 0; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }`;
const USUAL = [BOX, BODY, TITLE_STYLE, PRICE_STYLE, MUTED, ACTION_STYLE].join(
  '\n',
);

const VIEWS = {
  'overlay card': {
    about:
      'The picture is the card, with the name and the price written on it.',
    parts: [PRICE],
    own: ['picture'],
    shows: '€120',
    template: `${PICTURE('ratio="4 / 5"')}
<div class="body">
  TITLE
  ${PRICE_LABEL()}
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
:host > * { grid-area: 1 / 1; }
.body { z-index: 1; align-self: end; padding-block-start: calc(var(--space) * 14); background: linear-gradient(transparent, color-mix(in srgb, var(--color-surface) 92%, transparent) 55%); }`,
  },
  'horizontal card': {
    about:
      'The picture beside the text, also on a phone, for lists people read.',
    parts: [PRICE],
    own: ['picture'],
    shows: 'Fennel & Finch',
    template: `${PICTURE('ratio="1"')}
<div class="body">
  TITLE
  ${PRICE_LABEL()}
  <span class="muted">{{ $$.sellerName }} · {{ $$.location.city }}</span>
  @if ($$.description) {
    <p class="text">{{ $$.description }}</p>
  }
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
${TEXT_STYLE}
:host { grid-template-columns: minmax(96px, 32%) minmax(0, 1fr); }
/* On a phone the name and the price have to be enough. */
.text { display: none; }
@container (width > 30rem) { .text { display: -webkit-box; } }`,
  },
  'minimal card': {
    about: 'Only the picture, the name and the price, without a frame.',
    parts: [PRICE],
    own: ['picture'],
    shows: '€120',
    template: `${PICTURE('ratio="1" plain')}
<div class="line">
  TITLE
  ${PRICE_LABEL()}
</div>`,
    styles: `:host { position: relative; display: grid; gap: calc(var(--space) * 2); color: var(--color-text); font: 400 0.9375rem / 1.4 var(--font-body); }
entity-listing-picture { overflow: clip; border-radius: var(--radius); }
.line { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 calc(var(--space) * 3); }`,
  },
  'detailed card': {
    about: 'Everything somebody needs to decide without opening it.',
    parts: [PRICE, TYPE],
    own: ['label', 'picture'],
    shows: 'Draft',
    template: `${PICTURE('ratio="16 / 9"')}
<div class="body">
  <div class="top">
    TITLE
    @if ($$.status !== 'live') {
      <entity-listing-label [listing]="$$" />
    }
  </div>
  ${PRICE_LABEL()}
  ${ATTRIBUTES(8)}
  @if ($$.description) {
    <p class="text">{{ $$.description }}</p>
  }
  <div class="seller">
    <ds-avatar size="small" shape="square" [name]="$$.sellerName" />
    <span>{{ $$.sellerName }}</span>
    ${CITY}
  </div>
  ${RATING}
  <span class="muted">{{ 'Published' | text }} {{ $$.publishedAt | date }} · {{ '{count} views' | text: { count: $$.views } }}</span>
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
${TEXT_STYLE}
.top { display: flex; align-items: start; justify-content: space-between; gap: calc(var(--space) * 3); }
.seller { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }`,
  },
  'sponsored card': {
    about: 'Somebody paid for this place, and that is the first thing it says.',
    parts: [PRICE],
    own: ['picture'],
    shows: 'Sponsored',
    template: `<div class="notice">
  <ds-badge variant="outline">{{ 'Sponsored' | text }}</ds-badge>
  <span class="muted">{{ 'Paid for by {seller}' | text: { seller: $$.sellerName } }}</span>
</div>
${PICTURE('ratio="2 / 1" plain')}
<div class="body">
  TITLE
  ${PRICE_LABEL()}
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
:host { background: color-mix(in srgb, var(--color-primary) 5%, var(--color-surface)); }
.notice { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); padding: calc(var(--space) * 2) calc(var(--space) * 4); font-size: 0.8125rem; }`,
  },
  'comparison card': {
    about:
      'A column of a comparison: the same facts in the same order as its neighbors, also when one is missing.',
    parts: [
      PRICE,
      {
        ...TYPE,
        from: `import { Field } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';`,
        declares: ['Field'],
      },
    ],
    own: ['picture'],
    shows: '€120',
    template: `${PICTURE('ratio="1" plain')}
<div class="body">
  TITLE
  ${PRICE_LABEL()}
  ${ACTIONS}
</div>
<dl>
  @for (attribute of type()?.attributes; track attribute.name) {
    <div>
      <dt>{{ attribute.label | text }}</dt>
      <dd>
        @let value = $$.attributes[attribute.name];
        @if (value === undefined) {
          <span class="muted">{{ 'Not said' | text }}</span>
        } @else {
          <core-field surface="comparison-cell" [attribute]="attribute" [value]="value" />
        }
      </dd>
    </div>
  }
</dl>`,
    styles: `${USUAL}
.title { min-block-size: 2.6em; }
dl { margin: 0; }
dl > div { box-sizing: border-box; min-block-size: 60px; padding: calc(var(--space) * 2) calc(var(--space) * 4); border-block-start: 1px solid var(--color-border); }
dt { color: var(--color-text-muted); font-size: 0.8125rem; }
dd { margin: 0; }`,
  },
};

/** Not in the plan: the picture every card shares, with what is written on it. */
const PICTURE_VIEW = {
  about:
    'The first picture, with what people have to know before they open it.',
  code: `readonly ratio = input('4 / 3');
  /** Without anything written on it. */
  readonly plain = input(false, { transform: booleanAttribute });`,
  core: ['booleanAttribute'],
  own: ['label'],
  template: `<ds-image [ratio]="ratio()" [src]="$$.pictures[0]?.src" [alt]="$$.pictures[0]?.alt ?? ''" />
@if (!plain()) {
  <span class="notes">
    @if ($$.sponsored) {
      <ds-badge size="small">{{ 'Sponsored' | text }}</ds-badge>
    }
    @if ($$.status !== 'live') {
      <entity-listing-label [listing]="$$" />
    }
  </span>
}`,
  styles: `:host { position: relative; display: block; min-inline-size: 0; }
ds-image { inline-size: 100%; block-size: 100%; }
.notes { position: absolute; inset-block-start: calc(var(--space) * 2); inset-inline-start: calc(var(--space) * 2); display: flex; flex-wrap: wrap; gap: var(--space); }`,
};

const DRAWN_BY = {
  PriceLabel: '<entity-price-label',
  CardAttributes: '<core-card-attributes',
  Field: '<core-field',
};

/** In the shape `ui.mjs` works with. */
export function listingViews({ titleLink }) {
  const views = Object.entries(VIEWS).map(([name, view]) => {
    const parts = [...view.parts, { code: view.code ?? '', core: view.core }];
    const isDrawn = (one) => view.template.includes(DRAWN_BY[one]);
    const all = (key) => [...new Set(parts.flatMap((part) => part[key] ?? []))];
    // Some designs read a price or type without drawing it the usual way.
    const imported = all('from')
      .flatMap((lines) => lines.split('\n'))
      .filter((line) =>
        Object.keys(DRAWN_BY).every(
          (one) => !line.includes(`{ ${one} }`) || isDrawn(one),
        ),
      );
    return [
      name,
      {
        ...view,
        code: all('code').filter(Boolean).join('\n'),
        core: all('core'),
        uses: all('uses'),
        extra: [...new Set(imported)].join('\n'),
        declares: all('declares').filter(isDrawn),
        template: view.template.replace(
          'TITLE',
          () => `<div class="title">${titleLink}</div>`,
        ),
      },
    ];
  });
  return { picture: PICTURE_VIEW, ...Object.fromEntries(views) };
}

/** What the specs look for on each. */
export const LISTING_CARDS = Object.entries(VIEWS).map(([name, { shows }]) => [
  name,
  shows,
]);
