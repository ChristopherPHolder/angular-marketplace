/**
 * What matters most about each entity, for its views.
 *
 *   image     a picture that fills a card; `avatar` is one that stands for a person or shop
 *   subtitle  one line under the title
 *   amount    the number people look for
 *   facts     three or four fields for rows and hover cards, the first one last to go
 *   text      a longer text, cut after a few lines
 *   moment    when it happened, or happens
 *   usual     the status nobody has to read about where people choose, such as `live`
 *   highlight the part no other entity has: `template` with `$` for the entity itself,
 *             `styles`, `code` for the class, and `uses` from its own model
 */
import { COMPANY_LOOKS } from '../company/looks.mjs';
import { EVENTS_LOOKS } from '../events/looks.mjs';
import { MARKETING_LOOKS } from '../marketing/looks.mjs';
import { CONTENT_LOOKS } from '../content/looks.mjs';
import { PLATFORM_LOOKS } from '../platform/looks.mjs';
import { FINANCE_AUCTION_LOOKS } from '../finance-auctions/looks.mjs';
import { FLEET_STAFF_LOOKS } from '../fleet-staff/looks.mjs';
import { PLANNED_LOOKS } from '../planned/looks.mjs';

const percent = `number: { style: 'percent', maximumFractionDigits: 1 }`;
const unit = (name) =>
  `number: { style: 'unit', unit: '${name}', unitDisplay: 'long' }`;

export const LOOKS = {
  user: {
    avatar: 'picture',
    subtitle: 'city',
    facts: ['role', 'purchases', 'joinedAt'],
    text: 'about',
    moment: 'joinedAt',
    highlight: {
      template: `@if ($.verified) {
  <span class="line good"><ds-icon name="shield" [size]="18" /> {{ 'Identity checked' | text }}</span>
}
<span class="line muted">{{ '{count} purchases' | text: { count: $.purchases ?? 0 } }}</span>`,
    },
  },
  address: {
    subtitle: 'label',
    facts: ['use', 'recipient', 'postalCode'],
    text: 'instructions',
    highlight: {
      uses: ['addressLines'],
      code: 'protected readonly lines = computed(() => addressLines(this.address()));',
      template: `<address>
  @for (line of lines(); track $index) {
    <span>{{ line }}</span>
  }
</address>
@if ($.preferred) {
  <span class="line good"><ds-icon name="check" [size]="18" /> {{ 'Preferred' | text }}</span>
}`,
      styles: `address { display: grid; font-style: normal; }`,
    },
  },
  price: {
    subtitle: 'per',
    amount: 'amount',
    facts: ['per', 'taxRate', 'validUntil'],
    moment: 'validUntil',
    highlight: {
      uses: ['discountOf', 'taxIn'],
      code: `protected readonly discount = computed(() => discountOf(this.price()));
  protected readonly tax = computed(() => taxIn(this.price()));`,
      template: `<span class="line">
  <strong class="figure">{{ $.amount | money }}</strong>
  @if (discount(); as percentage) {
    <del>{{ $.before | money }}</del>
    <ds-badge tone="danger" size="small">−{{ percentage / 100 | ${percent} }}</ds-badge>
  }
</span>
@if ($.taxRate) {
  <span class="line muted">
    {{ ($.taxIncluded ? '{tax} tax included' : 'plus {tax} tax') | text: { tax: (tax() | money) } }}
  </span>
}`,
    },
  },
  metric: {
    subtitle: 'explanation',
    facts: ['group', 'period', 'target'],
    text: 'explanation',
    moment: 'measuredAt',
    highlight: {
      uses: ['metricChange', 'metricMood'],
      code: `protected readonly change = computed(() => metricChange(this.metric()));
  protected readonly mood = computed(() => metricMood(this.metric()));
  /** As a share of the highest point, for the bars. */
  protected readonly bars = computed(() => {
    const values = this.metric().points.map(({ value }) => value);
    const highest = Math.max(1, ...values);
    return values.map((value) => (value / highest) * 100);
  });`,
      template: `<span class="line">
  <strong class="figure">{{ $.value | number: { maximumFractionDigits: 1 } }}</strong>
  @if (change(); as percentage) {
    <span [class]="mood()">{{ percentage / 100 | number: { style: 'percent', signDisplay: 'always', maximumFractionDigits: 1 } }}</span>
  }
</span>
<span class="bars" aria-hidden="true">
  @for (bar of bars(); track $index) {
    <span [style.block-size.%]="bar"></span>
  }
</span>`,
      styles: `.bad { color: var(--color-danger); }
.bars { display: flex; align-items: end; gap: 2px; block-size: 40px; }
.bars span { flex: 1; border-radius: 2px 2px 0 0; background: color-mix(in srgb, var(--color-primary) 60%, transparent); }`,
    },
  },
  'media-asset': {
    image: 'picture',
    subtitle: 'folder',
    facts: ['kind', 'bytes', 'uploadedAt'],
    text: 'alt',
    moment: 'uploadedAt',
    highlight: {
      uses: ['fileSizeOf'],
      code: 'protected readonly size = computed(() => fileSizeOf(this.mediaAsset()));',
      template: `<span class="line muted">
  {{ size().value | number: { style: 'unit', unit: size().unit } }}
  @if ($.seconds; as seconds) {
    · {{ seconds | ${unit('second')} }}
  }
</span>
<span class="line">
  @for (tag of $.tags; track tag) {
    <ds-badge size="small" variant="outline">{{ tag }}</ds-badge>
  }
</span>`,
    },
  },
  client: {
    avatar: 'logo',
    subtitle: 'contactName',
    amount: 'monthlyFee',
    facts: ['package', 'markets', 'renewsAt'],
    moment: 'renewsAt',
    highlight: {
      uses: ['needsLargerPackage'],
      code: 'protected readonly needsMore = computed(() => needsLargerPackage(this.client()));',
      imports: [['Meter', 'meter']],
      template: `<ds-meter
  [value]="$.usage"
  [label]="'Of its limits used' | text"
  [valueText]="$.usage / 100 | ${percent}"
  [low]="60"
  [high]="90"
  [optimum]="0"
/>
@if (needsMore()) {
  <span class="line warn"><ds-icon name="warning" [size]="18" /> {{ 'Needs a larger package' | text }}</span>
}`,
    },
  },
  market: {
    avatar: 'logo',
    subtitle: 'address',
    facts: ['clientName', 'listings', 'language'],
    text: 'claim',
    moment: 'publishedAt',
    highlight: {
      template: `<span class="line">
  <strong class="figure">{{ $.listings | number }}</strong>
  <span class="muted">{{ 'listings' | text }}</span>
</span>
<span class="line muted">
  {{ '{count} modules, version {version}' | text: { count: $.modules.length, version: $.version } }}
</span>`,
    },
  },
  category: {
    usual: 'visible',
    image: 'picture',
    facts: ['listings', 'parentName'],
    text: 'description',
    highlight: {
      template: `<span class="line">
  <strong>{{ $.listings | number }}</strong>
  <span class="muted">{{ 'listings' | text }}</span>
</span>
@if ($.parentName) {
  <span class="line muted"><ds-icon name="chevron-right" [size]="16" /> {{ $.parentName }}</span>
}`,
    },
  },
  seller: {
    usual: 'active',
    avatar: 'logo',
    subtitle: 'city',
    facts: ['rating', 'sales', 'answersWithin'],
    text: 'about',
    moment: 'joinedAt',
    highlight: {
      uses: ['isSellerNew', 'isTopSeller'],
      code: `protected readonly isTop = computed(() => isTopSeller(this.seller()));
  protected readonly isNew = computed(() => isSellerNew(this.seller()));`,
      imports: [['Rating', 'rating']],
      template: `@if (isNew()) {
  <ds-badge tone="primary">{{ 'New here' | text }}</ds-badge>
} @else {
  <ds-rating
    [value]="$.rating"
    [label]="'{rating} out of 5 stars' | text: { rating: $.rating }"
    [valueText]="$.rating | number"
  >
    <span class="muted">({{ $.reviews | number }})</span>
  </ds-rating>
}
@if (isTop()) {
  <span class="line good"><ds-icon name="gem" [size]="18" /> {{ 'Top seller' | text }}</span>
}
<span class="line muted">{{ $.specialties.join(' · ') }}</span>`,
    },
  },
  listing: {
    usual: 'live',
    image: 'pictures',
    subtitle: 'sellerName',
    amount: 'price',
    facts: ['price', 'categoryName', 'quantity', 'publishedAt'],
    text: 'description',
    highlight: {
      uses: ['listingPrice'],
      code: `private readonly market = inject(MarketStore);
  protected readonly price = computed(() => listingPrice(this.listing()));
  /** Unknown when the market no longer sells this type. */
  protected readonly type = computed(
    () => this.market.configuration().catalog[this.listing().type],
  );`,
      extra: `import { inject } from '@angular/core';
import { CardAttributes } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { PriceLabel } from '@marketplace/entities/price/ui';`,
      declares: ['CardAttributes', 'PriceLabel'],
      template: `<entity-price-label class="figure" [price]="price()" />
@if (type(); as listingType) {
  <core-card-attributes [type]="listingType" [values]="$.attributes" />
}
<span class="line muted"><ds-icon name="map-pin" [size]="16" /> {{ $.location.city }}</span>`,
    },
  },
  collection: {
    usual: 'published',
    image: 'cover',
    subtitle: 'curator',
    facts: ['kind', 'followers', 'updatedAt'],
    text: 'description',
    moment: 'updatedAt',
    highlight: {
      template: `<span class="line">
  <strong>{{ '{count} listings' | text: { count: $.listingIds.length } }}</strong>
  <span class="muted"><ds-icon name="heart" [size]="16" /> {{ $.followers | number }}</span>
</span>`,
    },
  },
  guide: {
    usual: 'published',
    image: 'cover',
    subtitle: 'topic',
    facts: ['kind', 'minutes', 'authorName'],
    special: { when: 'startsAt', facts: ['startsAt', 'place'] },
    text: 'summary',
    highlight: {
      template: `@if ($.startsAt; as startsAt) {
  <span class="line good"><ds-icon name="calendar" [size]="18" /> {{ startsAt | date }} · {{ $.place }}</span>
}`,
    },
  },
  review: {
    usual: 'published',
    image: undefined,
    subtitle: 'authorName',
    facts: ['rating', 'listingName', 'helpful'],
    text: 'text',
    moment: 'writtenAt',
    highlight: {
      imports: [['Rating', 'rating']],
      template: `<ds-rating
  [value]="$.rating"
  [label]="'{rating} out of 5 stars' | text: { rating: $.rating }"
/>
@if ($.verified) {
  <span class="line good"><ds-icon name="check" [size]="18" /> {{ 'Bought here' | text }}</span>
}
@if ($.answer; as answer) {
  <blockquote>
    <span class="muted">{{ $.sellerName }}</span>
    {{ answer }}
  </blockquote>
}`,
      styles: `blockquote { display: grid; margin: 0; padding-inline-start: calc(var(--space) * 3); border-inline-start: 3px solid var(--color-border); }`,
    },
  },
  comment: {
    subtitle: 'guideName',
    facts: ['writtenAt'],
    text: 'text',
    moment: 'writtenAt',
    highlight: {
      template: `<blockquote>{{ $.text }}</blockquote>
<span class="line muted">{{ $.guideName }}</span>`,
      styles: `blockquote { margin: 0; padding-inline-start: calc(var(--space) * 3); border-inline-start: 3px solid var(--color-border); }`,
    },
  },
  question: {
    subtitle: 'askedByName',
    facts: ['listingName', 'helpful', 'askedAt'],
    text: undefined,
    moment: 'askedAt',
    highlight: {
      template: `@if ($.answer; as answer) {
  <p class="answer">{{ answer }}</p>
  <span class="line muted">{{ $.answeredByName }}</span>
} @else {
  <span class="line warn"><ds-icon name="clock" [size]="18" /> {{ 'Nobody has answered yet' | text }}</span>
}`,
      styles: `.answer { margin: 0; padding: calc(var(--space) * 3); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 8%, transparent); }`,
    },
  },
  booking: {
    subtitle: 'guestName',
    amount: 'total',
    facts: ['kind', 'startsAt', 'people'],
    text: 'note',
    moment: 'startsAt',
    highlight: {
      uses: ['bookingNights'],
      code: 'protected readonly nights = computed(() => bookingNights(this.booking()));',
      template: `<span class="when">
  <span><span class="muted">{{ 'From' | text }}</span> <strong>{{ $.startsAt | date }}</strong></span>
  <ds-icon name="arrow-right" [size]="18" />
  <span><span class="muted">{{ 'Until' | text }}</span> <strong>{{ $.endsAt | date }}</strong></span>
</span>
<span class="line muted">
  <ds-icon name="users" [size]="16" /> {{ $.people | number }}
  @if (nights()) {
    · {{ '{count} nights' | text: { count: nights() } }}
  }
  · {{ $.place }}
</span>`,
      styles: `.when { display: flex; align-items: center; gap: calc(var(--space) * 3); }
.when span span, .when strong { display: block; }`,
    },
  },
  offer: {
    subtitle: 'buyerName',
    amount: 'amount',
    facts: ['amount', 'askingPrice', 'expiresAt'],
    text: 'message',
    moment: 'madeAt',
    highlight: {
      uses: ['amountOnTheTable', 'belowAskingPrice'],
      code: `protected readonly amount = computed(() => amountOnTheTable(this.offer()));
  protected readonly below = computed(() => belowAskingPrice(this.offer()));`,
      template: `<span class="line">
  <strong class="figure">{{ amount() | money }}</strong>
  <span class="muted">{{ 'asked for {price}' | text: { price: ($.askingPrice | money) } }}</span>
</span>
@if (below(); as percentage) {
  <span class="line warn">{{ '{percentage} less than asked' | text: { percentage: (percentage / 100 | ${percent}) } }}</span>
}`,
    },
  },
  bid: {
    subtitle: 'bidderName',
    amount: 'amount',
    facts: ['amount', 'position', 'endsAt'],
    moment: 'placedAt',
    highlight: {
      imports: [['Countdown', 'countdown']],
      template: `<span class="line">
  <strong class="figure">{{ $.amount | money }}</strong>
  @if ($.maximum; as maximum) {
    <span class="muted">{{ 'goes up to {price}' | text: { price: (maximum | money) } }}</span>
  }
</span>
<ds-countdown
  hideSeconds
  [until]="$.endsAt"
  [label]="'Auction ends in' | text"
  [labels]="{ days: 'days' | text, hours: 'hours' | text, minutes: 'minutes' | text, seconds: 'seconds' | text }"
>
  {{ 'The auction is over' | text }}
</ds-countdown>`,
    },
  },
  order: {
    subtitle: 'sellerName',
    amount: 'total',
    facts: ['total', 'buyerName', 'placedAt'],
    text: 'note',
    moment: 'placedAt',
    highlight: {
      uses: ['orderItemCount'],
      code: `protected readonly count = computed(() => orderItemCount(this.order()));`,
      imports: [['Image', 'image']],
      template: `<ul class="lines">
  @for (line of $.lines.slice(0, 3); track $index) {
    <li>
      <ds-image ratio="1" alt="" [src]="line.picture?.src" />
      <span>{{ line.quantity }} × {{ line.listingName }}</span>
      <span class="muted">{{ line.price | money }}</span>
    </li>
  }
</ul>
<span class="line">
  <strong class="figure">{{ $.total | money }}</strong>
  <span class="muted">{{ '{count} items' | text: { count: count() } }}</span>
</span>`,
      styles: `.lines { display: grid; gap: calc(var(--space) * 2); margin: 0; padding: 0; list-style: none; }
.lines li { display: grid; align-items: center; grid-template-columns: 40px 1fr auto; gap: calc(var(--space) * 2); }`,
    },
  },
  shipment: {
    subtitle: 'carrier',
    facts: ['carrier', 'orderName', 'expectedAt'],
    moment: 'expectedAt',
    highlight: {
      uses: ['lastShipmentEvent', 'shipmentProgress'],
      code: `protected readonly progress = computed(() => shipmentProgress(this.shipment()));
  protected readonly last = computed(() => lastShipmentEvent(this.shipment()));`,
      imports: [['Progress', 'progress']],
      template: `<ds-progress
  [value]="progress()"
  [label]="'On its way' | text"
  [tone]="$.status === 'delivered' ? 'success' : $.status === 'delayed' || $.status === 'lost' ? 'warning' : 'primary'"
/>
@if (last(); as event) {
  <span class="line"><strong>{{ event.text }}</strong> <span class="muted">{{ event.place }}, {{ event.at | date }}</span></span>
}`,
    },
  },
  payment: {
    subtitle: 'methodText',
    amount: 'amount',
    facts: ['amount', 'method', 'createdAt'],
    moment: 'createdAt',
    highlight: {
      uses: ['isPaymentRisky'],
      code: 'protected readonly isRisky = computed(() => isPaymentRisky(this.payment()));',
      template: `<span class="line">
  <strong class="figure">{{ $.amount | money }}</strong>
  @if ($.refunded; as refunded) {
    <span class="muted">{{ '{amount} went back' | text: { amount: (refunded | money) } }}</span>
  }
</span>
<span class="line muted"><ds-icon name="credit-card" [size]="18" /> {{ $.methodText }}</span>
@if (isRisky()) {
  <span class="line warn"><ds-icon name="warning" [size]="18" /> {{ 'Look at this one before it goes on' | text }}</span>
}`,
    },
  },
  payout: {
    subtitle: 'sellerName',
    amount: 'amount',
    facts: ['amount', 'orders', 'arrivesAt'],
    moment: 'arrivesAt',
    highlight: {
      uses: ['feeShare'],
      code: 'protected readonly share = computed(() => feeShare(this.payout()));',
      template: `<dl class="sum">
  <dt>{{ 'Sales' | text }}</dt>
  <dd>{{ $.gross | money }}</dd>
  <dt>{{ 'Fees' | text }} ({{ share() / 100 | ${percent} }})</dt>
  <dd>−{{ $.fees | money }}</dd>
  <dt class="total">{{ 'Paid out' | text }}</dt>
  <dd class="total">{{ $.amount | money }}</dd>
</dl>`,
      styles: `.sum { display: grid; grid-template-columns: 1fr auto; gap: var(--space) calc(var(--space) * 4); margin: 0; }
.sum dd { margin: 0; text-align: end; font-variant-numeric: tabular-nums; }
.sum .total { padding-block-start: var(--space); border-block-start: 1px solid var(--color-border); font-weight: 600; }`,
    },
  },
  invoice: {
    subtitle: 'recipient',
    amount: 'total',
    facts: ['total', 'kind', 'dueAt'],
    moment: 'issuedAt',
    highlight: {
      template: `<dl class="sum">
  @for (line of $.lines; track $index) {
    <dt>{{ line.quantity }} × {{ line.text }}</dt>
    <dd>{{ line.price | money }}</dd>
  }
  <dt class="total">{{ 'Total' | text }}</dt>
  <dd class="total">{{ $.total | money }}</dd>
</dl>
<span class="line muted">
  @if ($.paidAt) {
    {{ 'Paid on {day}' | text: { day: ($.paidAt | date) } }}
  } @else {
    {{ 'Due on {day}' | text: { day: ($.dueAt | date) } }}
  }
</span>`,
      styles: `.sum { display: grid; grid-template-columns: 1fr auto; gap: var(--space) calc(var(--space) * 4); margin: 0; }
.sum dd { margin: 0; text-align: end; }
.sum .total { padding-block-start: var(--space); border-block-start: 1px solid var(--color-border); font-weight: 600; }`,
    },
  },
  claim: {
    image: undefined,
    subtitle: 'orderName',
    amount: 'amount',
    facts: ['amount', 'reason', 'answerBy'],
    text: 'description',
    moment: 'openedAt',
    highlight: {
      uses: ['whoseTurn'],
      code: `protected readonly turn = computed(
    () =>
      ({
        buyer: 'It is the buyer’s turn',
        seller: 'It is the seller’s turn',
        us: 'We decide next',
        nobody: 'Nothing left to do',
      })[whoseTurn(this.claim())],
  );`,
      template: `<span class="line">
  <strong class="figure">{{ $.amount | money }}</strong>
</span>
<span class="line warn"><ds-icon name="arrow-right" [size]="18" /> {{ turn() | text }}</span>
@if ($.decision; as decision) {
  <p class="decision">{{ decision }}</p>
}`,
      styles: `.decision { margin: 0; padding-inline-start: calc(var(--space) * 3); border-inline-start: 3px solid var(--color-success); }`,
    },
  },
  promotion: {
    subtitle: 'code',
    amount: undefined,
    facts: ['kind', 'used', 'endsAt'],
    text: 'terms',
    moment: 'endsAt',
    highlight: {
      template: `<span class="coupon">
  <strong class="figure">
    @if ($.percentage; as percentage) {
      −{{ percentage / 100 | ${percent} }}
    } @else if ($.amount) {
      −{{ $.amount | money }}
    } @else {
      <ds-icon name="gift" [size]="28" />
    }
  </strong>
  @if ($.code; as code) {
    <code>{{ code }}</code>
  }
</span>
@if ($.minimum; as minimum) {
  <span class="line muted">{{ 'from {price}' | text: { price: (minimum | money) } }}</span>
}`,
      styles: `.coupon { display: flex; align-items: center; justify-content: space-between; padding: calc(var(--space) * 3); border: 2px dashed var(--color-border); border-radius: var(--radius); }
code { font-size: 1.125em; letter-spacing: 0.08em; }`,
    },
  },
  campaign: {
    image: 'picture',
    subtitle: 'advertiserName',
    amount: 'budget',
    facts: ['goal', 'clicks', 'startsAt'],
    moment: 'startsAt',
    highlight: {
      uses: ['budgetUsed', 'clickRate'],
      code: `protected readonly used = computed(() => budgetUsed(this.campaign()));
  protected readonly rate = computed(() => clickRate(this.campaign()));`,
      imports: [['Progress', 'progress']],
      template: `<ds-progress [value]="used()" [label]="'Budget' | text">
  {{ $.spent | money }} / {{ $.budget | money }}
</ds-progress>
<span class="line">
  <strong>{{ rate() / 100 | ${percent} }}</strong>
  <span class="muted">{{ '{clicks} of {views} clicked' | text: { clicks: $.clicks ?? 0, views: $.impressions ?? 0 } }}</span>
</span>`,
    },
  },
  conversation: {
    subtitle: 'withName',
    facts: ['kind', 'unread', 'lastMessageAt'],
    moment: 'lastMessageAt',
    highlight: {
      uses: ['lastMessageOf'],
      code: 'protected readonly last = computed(() => lastMessageOf(this.conversation()));',
      template: `@if (last(); as message) {
  <p class="bubble">
    <strong>{{ message.authorName }}</strong>
    {{ message.text }}
  </p>
}
@if ($.unread) {
  <ds-badge tone="primary" variant="solid">{{ '{count} new' | text: { count: $.unread } }}</ds-badge>
}`,
      styles: `.bubble { margin: 0; padding: calc(var(--space) * 3); border-radius: calc(var(--radius) + 8px) calc(var(--radius) + 8px) calc(var(--radius) + 8px) 0; background: color-mix(in srgb, var(--color-text) 6%, transparent); }
.bubble strong { display: block; }`,
    },
  },
  notification: {
    subtitle: 'topic',
    facts: ['tone', 'channel', 'sentAt'],
    text: 'text',
    moment: 'sentAt',
    highlight: {
      template: `<span class="line muted">
  <span class="mark" [attr.data-tone]="$.tone"></span>
  {{ $.recipientName }}
</span>`,
      styles: `.mark { inline-size: 10px; block-size: 10px; border-radius: 50%; background: var(--color-text-muted); }
.mark[data-tone='success'] { background: var(--color-success); }
.mark[data-tone='warning'] { background: var(--color-warning); }
.mark[data-tone='danger'] { background: var(--color-danger); }`,
    },
  },
  'abuse-report': {
    subtitle: 'reportedByName',
    facts: ['reason', 'priority', 'reportedAt'],
    text: 'description',
    moment: 'reportedAt',
    highlight: {
      template: `<span class="line">
  <ds-icon name="flag" [size]="18" />
  <strong>{{ $.listingName ?? $.reportedUserName }}</strong>
</span>
@if ($.decision; as decision) {
  <span class="line good"><ds-icon name="check" [size]="18" /> {{ decision }}</span>
} @else {
  <span class="line muted">{{ $.handledByName ?? ('Nobody looks at it yet' | text) }}</span>
}`,
    },
  },
  case: {
    subtitle: 'openedByName',
    facts: ['number', 'topic', 'priority'],
    text: 'text',
    moment: 'updatedAt',
    highlight: {
      imports: [['Rating', 'rating']],
      template: `<span class="line muted">
  {{ $.number }}
  @if ($.assigneeName) {
    · {{ $.assigneeName }}
  }
</span>
@if ($.satisfaction; as satisfaction) {
  <ds-rating
    [value]="satisfaction"
    [label]="'{rating} out of 5 stars' | text: { rating: satisfaction }"
  />
} @else if ($.answerBy) {
  <span class="line warn"><ds-icon name="clock" [size]="18" /> {{ 'Answer until {day}' | text: { day: ($.answerBy | date) } }}</span>
}`,
    },
  },
  'source-connection': {
    subtitle: 'source',
    facts: ['successRate', 'milliseconds', 'schedule'],
    moment: 'lastRunAt',
    highlight: {
      uses: ['connectionHealth'],
      code: 'protected readonly health = computed(() => connectionHealth(this.sourceConnection()));',
      template: `<span class="line">
  <span class="light" [attr.data-health]="health()"></span>
  <strong>{{ $.successRate / 100 | ${percent} }}</strong>
  <span class="muted">{{ $.milliseconds | number: { style: 'unit', unit: 'millisecond' } }}</span>
</span>
<span class="line">
  @for (kind of $.provides; track kind) {
    <ds-badge size="small" variant="outline">{{ kind }}</ds-badge>
  }
</span>
@if ($.lastError; as problem) {
  <span class="line warn"><ds-icon name="warning" [size]="18" /> {{ problem }}</span>
}`,
      styles: `.light { inline-size: 12px; block-size: 12px; border-radius: 50%; background: var(--color-border); }
.light[data-health='good'] { background: var(--color-success); }
.light[data-health='slow'] { background: var(--color-warning); }
.light[data-health='bad'] { background: var(--color-danger); }`,
    },
  },
  quote: {
    subtitle: 'provider',
    amount: 'total',
    facts: ['total', 'kind', 'validUntil'],
    text: 'conditions',
    moment: 'validUntil',
    highlight: {
      template: `<span class="line">
  @if ($.monthly; as monthly) {
    <strong class="figure">{{ monthly | money }}</strong>
    <span class="muted">{{ 'per month, {total} in all' | text: { total: ($.total | money) } }}</span>
  } @else {
    <strong class="figure">{{ $.total | money }}</strong>
  }
</span>
<ul class="ticks">
  @for (part of $.includes; track part) {
    <li><ds-icon name="check" [size]="16" /> {{ part }}</li>
  }
</ul>`,
      styles: `.ticks { display: grid; gap: var(--space); margin: 0; padding: 0; list-style: none; }`,
    },
  },

  ...COMPANY_LOOKS,
  ...EVENTS_LOOKS,
  ...MARKETING_LOOKS,
  ...CONTENT_LOOKS,
  ...PLATFORM_LOOKS,
  ...FINANCE_AUCTION_LOOKS,
  ...FLEET_STAFF_LOOKS,
  ...PLANNED_LOOKS,
};
