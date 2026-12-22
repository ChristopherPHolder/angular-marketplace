/**
 * The cards only listings have. Each is a design of its own, for things that
 * are looked at differently: a flat isn't chosen like a ticket.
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
const DISCOUNT = {
  code: `protected readonly discount = computed(() => discountOf(this.price()));`,
  from: `import { discountOf } from '@marketplace/entities/price/model';`,
};
const STATUS = {
  code: `protected readonly status = computed(() => listingOption(LISTING_STATUSES, this.listing().status));`,
  uses: ['listingOption', 'LISTING_STATUSES'],
};
const PER = {
  code: `protected readonly per = computed(() => listingOption(LISTING_PER_OPTIONS, this.listing().per));`,
  uses: ['listingOption', 'LISTING_PER_OPTIONS'],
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
const COUNTDOWN = (label, over) => `@if ($$.endsAt; as endsAt) {
  <ds-countdown
    [until]="endsAt"
    [urgentMinutes]="60"
    [label]="'${label}' | text"
    [labels]="{ days: 'd' | text, hours: 'h' | text, minutes: 'min' | text, seconds: 's' | text }"
  >
    {{ '${over}' | text }}
  </ds-countdown>
}`;

const BOX = `:host { position: relative; display: grid; align-content: start; overflow: clip; border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); container-type: inline-size; color: var(--color-text); font: 400 0.9375rem / 1.45 var(--font-body); }`;
const BODY = `.body { display: grid; align-content: start; gap: calc(var(--space) * 2); min-inline-size: 0; padding: calc(var(--space) * 4); }`;
const TITLE_STYLE = `.title { font: 600 1.0625rem / 1.3 var(--font-heading); overflow-wrap: anywhere; }`;
const PRICE_STYLE = `.price { font: 700 1.25rem / 1.2 var(--font-heading); }`;
const MUTED = `.muted { color: var(--color-text-muted); }`;
/** Above the link that covers the card. */
const ACTION_STYLE = `.actions { position: relative; z-index: 2; display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }
.actions:empty { display: none; }`;
const TEXT_STYLE = `.text { display: -webkit-box; overflow: hidden; margin: 0; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }`;
const USUAL = [BOX, BODY, TITLE_STYLE, PRICE_STYLE, MUTED, ACTION_STYLE].join('\n');

const VIEWS = {
  'overlay card': {
    about: 'The picture is the card, with the name and the price written on it.',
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
    about: 'The picture beside the text, also on a phone, for lists people read.',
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
    parts: [PRICE, TYPE, STATUS],
    own: ['picture'],
    shows: 'Draft',
    template: `${PICTURE('ratio="16 / 9"')}
<div class="body">
  <div class="top">
    TITLE
    <ds-badge dot [tone]="status().tone">{{ status().label | text }}</ds-badge>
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
  'price-first card': {
    about: 'The price is what people compare, so it comes first and largest.',
    parts: [PRICE],
    own: ['picture'],
    shows: '€120',
    template: `<div class="body">
  ${PRICE_LABEL()}
  TITLE
  ${CITY}
  ${ACTIONS}
</div>
${PICTURE('ratio="1" plain')}`,
    styles: `${USUAL}
:host { align-items: center; grid-template-columns: minmax(0, 1fr) minmax(72px, 30%); }
.price { font-size: clamp(1.5rem, 9cqi, 2.25rem); }
.title { font-weight: 400; }
entity-listing-picture { margin: calc(var(--space) * 3); overflow: clip; border-radius: var(--radius); }`,
  },
  'seller-first card': {
    about: 'Who sells it comes before what it is, for markets people come to for the sellers.',
    parts: [PRICE],
    own: ['picture'],
    shows: 'Fennel & Finch',
    template: `<div class="seller">
  <ds-avatar shape="square" [name]="$$.sellerName" />
  <div>
    <strong>{{ $$.sellerName }}</strong>
    <span class="muted">{{ $$.location.city }} · {{ $$.publishedAt | date }}</span>
  </div>
</div>
${PICTURE('ratio="4 / 3"')}
<div class="body">
  TITLE
  ${PRICE_LABEL()}
  ${RATING}
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
.seller { display: flex; align-items: center; gap: calc(var(--space) * 3); padding: calc(var(--space) * 3) calc(var(--space) * 4); }
.seller div { display: grid; min-inline-size: 0; }`,
  },
  'video card': {
    about: 'Plays its video in place. Nothing is downloaded before somebody asks for it.',
    parts: [
      PRICE,
      {
        code: `protected readonly isPlaying = linkedSignal<string, boolean>({
    source: () => this.listing().id,
    computation: () => false,
  });`,
        core: ['linkedSignal'],
      },
    ],
    own: ['picture'],
    shows: '€120',
    template: `<div class="stage">
  @if (isPlaying() && $$.videoAddress; as address) {
    <video controls autoplay playsinline [src]="address" [attr.aria-label]="title()" (ended)="isPlaying.set(false)"></video>
  } @else {
    ${PICTURE('ratio="9 / 12"')}
    @if ($$.videoAddress) {
      <button type="button" [attr.aria-label]="'Play the video of {title}' | text: { title: title() }" (click)="isPlaying.set(true)">
        <ds-icon name="play" [size]="28" [filled]="true" />
      </button>
    }
  }
</div>
<div class="body">
  TITLE
  ${PRICE_LABEL()}
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
.stage { position: relative; display: grid; }
video { position: relative; z-index: 2; inline-size: 100%; aspect-ratio: 9 / 12; object-fit: contain; background: var(--color-text); }
button { position: absolute; z-index: 2; inset: 0; display: grid; place-items: center; inline-size: 64px; block-size: 64px; margin: auto; border: 0; border-radius: 50%; background: color-mix(in srgb, var(--color-surface) 85%, transparent); color: var(--color-text); cursor: pointer; }
button:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }`,
  },
  'swipeable card': {
    about: 'All pictures side by side: a finger or the keyboard moves through them.',
    parts: [PRICE],
    own: [],
    shows: '3 pictures',
    template: `<div class="strip" tabindex="0" role="group" [attr.aria-label]="'Pictures of {title}' | text: { title: title() }">
  @for (picture of $$.pictures; track $index) {
    <ds-image ratio="4 / 3" [src]="picture.src" [alt]="picture.alt" />
  } @empty {
    <ds-image ratio="4 / 3" alt="" [src]="undefined" />
  }
</div>
<div class="body">
  <span class="muted">{{ '{count} pictures' | text: { count: $$.pictures.length } }}</span>
  TITLE
  ${PRICE_LABEL()}
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
/* Above the link, or a finger could never reach it. */
.strip { position: relative; z-index: 2; display: grid; overflow-x: auto; grid-auto-columns: 100%; grid-auto-flow: column; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: none; }
.strip > * { scroll-snap-align: start; }
.strip:focus-visible { outline: 2px solid var(--color-focus); outline-offset: -2px; }`,
  },
  'auction card': {
    about: 'What the highest bid is, how many there are and how long it still takes.',
    parts: [],
    own: ['picture'],
    shows: 'bids',
    template: `${PICTURE('ratio="4 / 3"')}
<div class="body">
  TITLE
  <dl>
    <div>
      <dt>{{ ($$.bids ? 'Highest bid' : 'Starts at') | text }}</dt>
      <dd class="price">{{ $$.price | money }}</dd>
    </div>
    <div>
      <dt>{{ '{count} bids' | text: { count: $$.bids } }}</dt>
      <dd>${COUNTDOWN('Auction ends in', 'The auction is over')}</dd>
    </div>
  </dl>
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
dl { display: flex; flex-wrap: wrap; justify-content: space-between; gap: calc(var(--space) * 3); margin: 0; padding-block-start: calc(var(--space) * 2); border-block-start: 1px solid var(--color-border); }
dt { color: var(--color-text-muted); font-size: 0.8125rem; }
dd { margin: 0; }`,
  },
  'rental card': {
    about: 'What it costs per night or month, and what a guest wants to know first.',
    parts: [TYPE, PER],
    own: ['picture'],
    shows: 'Eastmere',
    template: `${PICTURE('ratio="3 / 2"')}
<div class="body">
  <div class="top">
    <span class="muted">{{ $$.location.city }}, {{ $$.location.country }}</span>
    ${RATING}
  </div>
  TITLE
  ${ATTRIBUTES(3)}
  <span class="rent"><strong class="price">{{ $$.price | money }}</strong> {{ 'per' | text }} {{ per().label | text }}</span>
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
.top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space) calc(var(--space) * 3); }
.rent { text-transform: lowercase; }`,
  },
  'job card': {
    about: 'No picture: the employer, the place and the pay say more.',
    parts: [TYPE, PER],
    own: [],
    shows: 'Fennel & Finch',
    template: `<div class="body">
  <div class="employer">
    <ds-avatar shape="square" [name]="$$.sellerName" />
    <div>
      TITLE
      <span class="muted">{{ $$.sellerName }}</span>
    </div>
  </div>
  ${ATTRIBUTES(4)}
  <div class="facts">
    ${CITY}
    <span class="muted"><ds-icon name="wallet" [size]="16" /> {{ $$.price | money }} / {{ per().label | text }}</span>
    <span class="muted"><ds-icon name="clock" [size]="16" /> {{ $$.publishedAt | date }}</span>
  </div>
  ${ACTIONS}
</div>`,
    styles: `${[BOX, BODY, TITLE_STYLE, MUTED, ACTION_STYLE].join('\n')}
.employer { display: flex; align-items: start; gap: calc(var(--space) * 3); }
.employer div { display: grid; min-inline-size: 0; }
.facts { display: flex; flex-wrap: wrap; gap: var(--space) calc(var(--space) * 4); }`,
  },
  'ticket card': {
    about: 'Looks like what people will hold in their hands: the day on the stub, the rest beside it.',
    parts: [PRICE],
    own: [],
    shows: 'left',
    template: `<div class="stub">
  @if ($$.endsAt; as day) {
    <time [attr.datetime]="day">{{ day | date }}</time>
  } @else {
    <ds-icon name="calendar" [size]="28" />
  }
</div>
<div class="body">
  TITLE
  ${CITY}
  <div class="end">
    ${PRICE_LABEL()}
    <ds-badge [tone]="$$.quantity < 5 ? 'danger' : 'neutral'">{{ '{count} left' | text: { count: $$.quantity } }}</ds-badge>
  </div>
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
:host { grid-template-columns: 6rem minmax(0, 1fr); mask: radial-gradient(circle at 6rem 0, transparent 9px, black 10px) top / 100% 51% no-repeat, radial-gradient(circle at 6rem 100%, transparent 9px, black 10px) bottom / 100% 51% no-repeat; }
.stub { display: grid; place-items: center; padding: calc(var(--space) * 3); border-inline-end: 2px dashed var(--color-border); background: color-mix(in srgb, var(--color-primary) 12%, transparent); font: 700 1rem / 1.25 var(--font-heading); text-align: center; }
.end { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: calc(var(--space) * 2); }`,
  },
  'service card': {
    about: 'Who does it, how good they are and what an hour costs.',
    parts: [PER],
    own: [],
    shows: 'from',
    template: `<div class="body">
  <ds-avatar size="large" [name]="$$.sellerName" [image]="$$.pictures[0]?.src ?? ''" />
  <div class="who">
    TITLE
    <span class="muted">{{ $$.sellerName }}, {{ $$.location.city }}</span>
    ${RATING}
  </div>
  @if ($$.description) {
    <p class="text">{{ $$.description }}</p>
  }
  <span class="from">{{ 'from' | text }} <strong class="price">{{ $$.price | money }}</strong> / {{ per().label | text }}</span>
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
${TEXT_STYLE}
.body { grid-template-columns: auto minmax(0, 1fr); column-gap: calc(var(--space) * 4); }
.who { display: grid; }
.text, .from, .actions { grid-column: 1 / -1; }`,
  },
  'property card': {
    about: 'A home: the price and the place in front, then rooms and size.',
    parts: [PRICE, TYPE],
    own: ['picture'],
    shows: 'Eastmere',
    template: `${PICTURE('ratio="3 / 2"')}
<div class="body">
  <div class="top">
    ${PRICE_LABEL()}
    <span class="muted"><ds-icon name="camera" [size]="16" /> {{ $$.pictures.length | number }}</span>
  </div>
  <strong class="place"><ds-icon name="map-pin" [size]="18" /> {{ $$.location.city }}</strong>
  ${ATTRIBUTES(4)}
  TITLE
  <span class="muted">{{ $$.sellerName }}</span>
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
.top { display: flex; align-items: baseline; justify-content: space-between; gap: calc(var(--space) * 3); }
.title { color: var(--color-text-muted); font: 400 0.9375rem / 1.4 var(--font-body); }`,
  },
  'vehicle card': {
    about: 'The facts people compare, as a small table under a wide picture.',
    parts: [
      PRICE,
      {
        ...TYPE,
        code: `${TYPE.code}
  protected readonly facts = computed(() => {
    const type = this.type();
    return type ? cardAttributes(type, this.listing().attributes, 6) : [];
  });`,
        from: `import { Field } from '@marketplace/core/catalog/ui';
import { cardAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';`,
        declares: ['Field'],
      },
    ],
    own: ['picture'],
    shows: '€120',
    template: `${PICTURE('ratio="21 / 10"')}
<div class="body">
  <div class="top">
    TITLE
    ${PRICE_LABEL()}
  </div>
  <dl>
    @for (fact of facts(); track fact.attribute.name) {
      <div>
        <dt>{{ fact.attribute.label | text }}</dt>
        <dd><core-field surface="card-label" [attribute]="fact.attribute" [value]="fact.value" /></dd>
      </div>
    }
  </dl>
  ${CITY}
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
.top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: var(--space) calc(var(--space) * 3); }
dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr)); gap: 1px; margin: 0; background: var(--color-border); }
dl > div { padding: calc(var(--space) * 2); background: var(--color-surface); }
dt { color: var(--color-text-muted); font-size: 0.8125rem; }
dd { margin: 0; font-weight: 600; }`,
  },
  'grocery card': {
    about: 'Small, with the whole thing in the picture and what a kilogram costs.',
    parts: [PER, PRICE, DISCOUNT],
    own: [],
    shows: '€120',
    template: `<ds-image ratio="1" fit="contain" alt="" [src]="$$.pictures[0]?.src" />
@if (discount(); as percentage) {
  <ds-badge class="off" tone="danger" variant="solid">−{{ percentage / 100 | number: { style: 'percent' } }}</ds-badge>
}
<strong class="price">{{ $$.price | money }}</strong>
@if ($$.per !== 'once') {
  <span class="muted">/ {{ per().label | text }}</span>
}
TITLE
@if ($$.quantity === 0) {
  <span class="muted">{{ 'Back soon' | text }}</span>
}
${ACTIONS}`,
    styles: `${[BOX, PRICE_STYLE, MUTED, ACTION_STYLE].join('\n')}
:host { gap: var(--space); padding: calc(var(--space) * 3); }
.off { position: absolute; inset-block-start: calc(var(--space) * 2); inset-inline-end: calc(var(--space) * 2); }
.title { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.actions { margin-block-start: calc(var(--space) * 2); }`,
  },
  'deal card': {
    about: 'How much less it costs, how long and how many are left.',
    parts: [PRICE, DISCOUNT],
    own: ['picture'],
    shows: 'left',
    template: `${PICTURE('ratio="4 / 3" plain')}
@if (discount(); as percentage) {
  <strong class="off">−{{ percentage / 100 | number: { style: 'percent' } }}</strong>
}
<div class="body">
  TITLE
  ${PRICE_LABEL()}
  <ds-meter
    [value]="$$.quantity"
    [max]="12"
    [low]="4"
    [high]="8"
    [optimum]="12"
    [label]="'Still there' | text"
    [valueText]="'{count} left' | text: { count: $$.quantity }"
  />
  ${COUNTDOWN('This price ends in', 'This price is over')}
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
.price { color: var(--color-danger); }
.off { position: absolute; z-index: 1; inset-block-start: calc(var(--space) * 3); inset-inline-start: 0; padding: calc(var(--space) * 1.5) calc(var(--space) * 3); border-radius: 0 var(--radius) var(--radius) 0; background: var(--color-danger); color: var(--color-surface); font: 700 1.25rem / 1 var(--font-heading); }`,
  },
  'sold card': {
    about: 'Gone, but still useful: what it went for tells others what theirs is worth.',
    parts: [],
    own: [],
    shows: 'Sold',
    template: `<div class="gone">
  <ds-image ratio="4 / 3" alt="" [src]="$$.pictures[0]?.src" />
  <strong class="stamp">{{ 'Sold' | text }}</strong>
</div>
<div class="body">
  TITLE
  <span class="muted">{{ 'Went for {price}' | text: { price: ($$.price | money) } }}</span>
  <span class="muted">{{ '{count} people had saved it' | text: { count: $$.favorites } }}</span>
  ${ACTIONS}
</div>`,
    styles: `${[BOX, BODY, TITLE_STYLE, MUTED, ACTION_STYLE].join('\n')}
.gone { display: grid; place-items: center; }
.gone > * { grid-area: 1 / 1; }
ds-image { inline-size: 100%; filter: grayscale(1); opacity: 0.55; }
.stamp { padding: calc(var(--space) * 1.5) calc(var(--space) * 5); border: 3px solid currentcolor; border-radius: var(--radius); background: color-mix(in srgb, var(--color-surface) 80%, transparent); color: var(--color-danger); font: 700 1.5rem / 1 var(--font-heading); rotate: -8deg; text-transform: uppercase; }`,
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
  'digital card': {
    about: 'Something to download: it is there at once, and there is nothing to send.',
    parts: [PRICE, TYPE],
    own: [],
    shows: 'Ready to download at once',
    template: `<div class="cover">
  <ds-image ratio="3 / 4" alt="" [src]="$$.pictures[0]?.src"><ds-icon name="file" [size]="32" /></ds-image>
</div>
<div class="body">
  TITLE
  <span class="muted">{{ $$.sellerName }}</span>
  ${ATTRIBUTES(3)}
  <span class="instant"><ds-icon name="download" [size]="18" /> {{ 'Ready to download at once' | text }}</span>
  ${PRICE_LABEL()}
  ${ACTIONS}
</div>`,
    styles: `${USUAL}
:host { grid-template-columns: minmax(80px, 30%) minmax(0, 1fr); }
.cover { display: grid; align-content: center; padding: calc(var(--space) * 4) 0 calc(var(--space) * 4) calc(var(--space) * 4); }
.cover ds-image { box-shadow: var(--shadow); }
.instant { display: flex; align-items: center; gap: calc(var(--space) * 1.5); color: var(--color-success); }`,
  },
  'comparison card': {
    about: 'A column of a comparison: the same facts in the same order as its neighbors, also when one is missing.',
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
  'map pin': {
    about: 'Its price on a map, pointing at where it is. The name is there for people who hear the map.',
    parts: [],
    own: [],
    shows: '€120',
    host: `{ '[class.selected]': 'selected()' }`,
    code: `/** The one whose details show right now. */
  readonly selected = input(false, { transform: booleanAttribute });`,
    core: ['booleanAttribute'],
    template: `<strong>{{ $$.price | money }}</strong>
<span class="name">TITLE</span>`,
    styles: `:host { position: relative; display: inline-grid; padding: calc(var(--space) * 1.5) calc(var(--space) * 3); border: 1px solid var(--color-border); border-radius: 999px; background: var(--color-surface); box-shadow: var(--shadow); color: var(--color-text); font: 600 0.875rem / 1.2 var(--font-body); white-space: nowrap; translate: -50% calc(-100% - 8px); }
:host::before { position: absolute; inset-block-end: -5px; inset-inline-start: calc(50% - 5px); inline-size: 8px; block-size: 8px; border: solid var(--color-border); border-width: 0 1px 1px 0; background: inherit; content: ''; rotate: 45deg; }
:host(.selected) { z-index: 1; border-color: var(--color-primary); background: var(--color-primary); color: var(--color-on-primary); }
.name { position: absolute; inset: 0; border-radius: inherit; color: transparent; font-size: 0; }
@media (pointer: coarse) { .name { inset: -8px; } }`,
  },
};

/** Not in the plan: the picture every card shares, with what is written on it. */
const PICTURE_VIEW = {
  about: 'The first picture, with what people have to know before they open it.',
  code: `readonly ratio = input('4 / 3');
  /** Without anything written on it. */
  readonly plain = input(false, { transform: booleanAttribute });
  protected readonly status = computed(() => {
    const { status } = this.listing();
    return status === 'live' ? undefined : listingOption(LISTING_STATUSES, status);
  });`,
  core: ['booleanAttribute'],
  uses: ['listingOption', 'LISTING_STATUSES'],
  template: `<ds-image [ratio]="ratio()" [src]="$$.pictures[0]?.src" [alt]="$$.pictures[0]?.alt ?? ''" />
@if (!plain()) {
  <span class="notes">
    @if ($$.sponsored) {
      <ds-badge size="small">{{ 'Sponsored' | text }}</ds-badge>
    }
    @if (status(); as state) {
      <ds-badge size="small" variant="solid" [tone]="state.tone">{{ state.label | text }}</ds-badge>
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
export function listingViews({ titleLink, title }) {
  const views = Object.entries(VIEWS).map(([name, view]) => {
    const parts = [title, ...view.parts, { code: view.code ?? '', core: view.core }];
    const isDrawn = (one) => view.template.includes(DRAWN_BY[one]);
    const all = (key) => [...new Set(parts.flatMap((part) => part[key] ?? []))];
    // Some designs read a price or type without drawing it the usual way.
    const imported = all('from')
      .flatMap((lines) => lines.split('\n'))
      .filter((line) => Object.keys(DRAWN_BY).every((one) => !line.includes(`{ ${one} }`) || isDrawn(one)));
    return [
      name,
      {
        ...view,
        code: all('code').filter(Boolean).join('\n'),
        core: all('core'),
        uses: all('uses'),
        extra: [...new Set(imported)].join('\n'),
        declares: all('declares').filter(isDrawn),
        template: view.template.replace('TITLE', name === 'map pin' ? titleLink : `<div class="title">${titleLink}</div>`),
      },
    ];
  });
  return { picture: PICTURE_VIEW, ...Object.fromEntries(views) };
}

/** What the specs look for on each. */
export const LISTING_CARDS = Object.entries(VIEWS).map(([name, { shows }]) => [name, shows]);
