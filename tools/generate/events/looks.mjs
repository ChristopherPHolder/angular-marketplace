/** What matters most about each of them, like ../entities/looks.mjs. */
export const EVENTS_LOOKS = {
  venue: {
    image: 'picture',
    subtitle: 'city',
    facts: ['kind', 'city', 'capacity'],
    text: 'description',
    moment: 'updatedAt',
    highlight: {
      template: `<span class="line"><ds-icon name="users" [size]="18" /> {{ '{count} people' | text: { count: $.capacity } }}</span>`,
    },
  },
  'venue-event': {
    image: 'picture',
    subtitle: 'venueName',
    facts: ['startsAt', 'venueName', 'kind'],
    text: 'description',
    moment: 'startsAt',
    highlight: {
      uses: ['cheapestPrice', 'placesLeft'],
      code: `protected readonly from = computed(() => cheapestPrice(this.venueEvent()));
  protected readonly left = computed(() => placesLeft(this.venueEvent()));`,
      template: `<span class="line"><ds-icon name="calendar" [size]="18" /> {{ $.startsAt | date }}</span>
@if (from(); as price) {
  <span class="line"><strong class="figure">{{ 'From {price}' | text: { price: (price | money) } }}</strong></span>
}
<span class="line muted">{{ left() ? ('{count} places left' | text: { count: left() }) : ('Sold out' | text) }}</span>`,
    },
  },
  season: {
    subtitle: 'venueName',
    facts: ['venueName', 'discount', 'endsAt'],
    text: 'description',
    moment: 'startsAt',
    highlight: {
      template: `<strong class="figure">{{ '{count} events' | text: { count: $.eventIds.length } }}</strong>`,
    },
  },
  ticket: {
    subtitle: 'eventName',
    amount: 'price',
    facts: ['placeName', 'price', 'channel'],
    moment: 'bookedAt',
    highlight: {
      template: `<strong class="figure">{{ $.placeName }}</strong>`,
    },
  },
};
