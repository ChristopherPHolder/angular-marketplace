/** What the widgets around one listing show. */
import { aboutSeller } from '../families/about.mjs';
import { check, form } from '../families/asking.mjs';
import { days, slots } from '../families/choosing.mjs';
import { collection } from '../families/collection.mjs';
import { keyFacts, specifications } from '../families/facts.mjs';
import { gallery } from '../families/gallery.mjs';
import { chart, scale } from '../families/numbers.mjs';
import { records, tags } from '../families/reading.mjs';
import { map, pictures, player, turn } from '../families/seeing.mjs';
import { badge, progress } from '../families/telling.mjs';
import {
  description,
  ratingSummary,
  reviewList,
  sellerCard,
  shareMenu,
  variantPicker,
} from './own/listing.mjs';

export const LISTING = {
  'details/gallery': gallery,
  'details/key-facts': keyFacts,
  'details/specifications': specifications,
  'details/description': description,
  'details/share-menu': shareMenu,
  'details/documents': records({
    doc: 'The papers that come with it, and what each one proves.',
    title: 'Documents',
    attribute: { name: 'documents', label: 'Documents' },
    columns: 'name:Document|says:What it shows|pages:Pages:number',
    rows: [
      'Bill of sale | Who bought it first, and when | 2',
      'Manual | Everything it can do, in four languages | 148',
      'Warranty card | Covered until March 2028 | 1',
      'Inspection report | 42 points, two small remarks | 6',
    ],
    empty: 'There are no documents with this one',
    rowDoc: 'A paper that comes with it.',
  }),

  'history/ownership-timeline': records({
    doc: 'Who had it, and what for.',
    title: 'Who had it before',
    attribute: { name: 'ownership', label: 'Previous owners' },
    columns: 'since:Since:day|who:Owner|why:What for',
    rows: [
      '2017-04-12 | First owner | Bought new, used on weekends',
      '2020-09-03 | Second owner | Daily use in the city',
      '2023-06-21 | The seller | Hardly used, kept indoors',
    ],
    empty: 'The seller hasn’t said who had it before',
    rowDoc: 'Somebody who had it, from which day on.',
  }),
  'history/service-records': records({
    doc: 'What was looked after, when and by whom.',
    title: 'Service history',
    attribute: { name: 'service-history', label: 'Service history' },
    columns: 'day:Day:day|work:Work|by:Done by|cost:Cost:money',
    rows: [
      '2025-11-08 | Yearly service | Harlow & Pike | 240',
      '2025-02-19 | Worn parts replaced | Harlow & Pike | 385',
      '2023-10-30 | Yearly service | Tidewater Workshop | 210',
      '2022-03-14 | Repair after a scratch | Tidewater Workshop | 95',
    ],
    empty: 'There is no service history',
    rowDoc: 'One visit to a workshop.',
  }),

  'questions/questions-and-answers': collection({
    entity: 'question',
    doc: 'What others asked about this listing, with the seller’s answers.',
    title: 'Questions and answers',
    empty: 'Nobody has asked anything yet',
    whenEmpty: 'say',
    of: 'listing',
    sort: '-helpful',
    with: 'helpful: 3',
    count: 5,
    views: { full: 'card', compact: 'row' },
    arrangements: { full: 'list' },
  }),
  'questions/ask-a-question': form({
    doc: 'A question to the seller, which others can read with its answer.',
    title: 'Ask the seller',
    text: 'Questions and answers are public, so they help the next person too. Don’t write down phone numbers or addresses.',
    fields: ['text:Your question:long-text!'],
    submit: 'Send question',
    done: 'Your question is on its way',
    injects: '  private readonly session = inject(Session);',
    send: `this.store.ask({
        text: String(answers['text']),
        listingId: this.listingId ?? '',
        askedById: this.session.user()?.id ?? '',
      })`,
  }),

  'reviews/rating-summary': ratingSummary,
  'reviews/review-list': reviewList,
  'reviews/review-photos': pictures({
    doc: 'What buyers photographed at home.',
    title: 'Photos from buyers',
    empty: 'Nobody has added photos yet',
    of: {
      entity: 'review',
      request: `{ sort: '-helpful', filters: { ...(this.listingId && { listingId: this.listingId }) }, pageSize: 12 }`,
      injects: `  private readonly listingId = this.widget.context['listingId'];`,
      pictures: '({ pictures }) => pictures',
      first: '/^Drawing/',
      count: 8,
    },
  }),

  'sellers/seller-card': sellerCard,
  'sellers/more-from-this-seller': collection({
    entity: 'listing',
    doc: 'What else whoever sells this has to offer.',
    title: 'More from this seller',
    empty: 'This seller has nothing else at the moment',
    bySeller: true,
    sort: '-publishedAt',
    filters: "status: 'live'",
  }),
  'sellers/seller-badges': tags({
    doc: 'What somebody has shown to be true about themselves, in a few words.',
    title: 'Good to know about this seller',
    icon: 'success',
    rows: [
      'Papers checked by us',
      'Answers within hours',
      'Rated 4.5 or better',
      'More than 100 sales',
    ],
    feed: (at) => {
      const base = aboutSeller(at, {
        with: 'verified: true, answersWithin: 3, rating: 4.8, sales: 212',
        without: 'verified: false, answersWithin: 48, rating: 3.2, sales: 2',
        isEmpty: '!tags().length',
        empty: 'This seller is new here',
      });
      return {
        base: { ...base, inputs: [] },
        members: `  protected readonly tags = computed((): readonly ${at.name}Tag[] => {
    const seller = this.seller.hasValue() ? this.seller.value() : undefined;
    if (!seller) return [];
    return [
      { name: 'Papers checked by us', isTrue: seller.verified },
      { name: 'Answers within hours', isTrue: seller.answersWithin <= 12 },
      { name: 'Rated 4.5 or better', isTrue: seller.rating >= 4.5 },
      { name: 'More than 100 sales', isTrue: seller.sales > 100 },
    ].filter(({ isTrue }) => isTrue);
  });`,
        rowDoc: 'Something that is true about this seller.',
      };
    },
  }),

  'pricing/price-rating': scale({
    doc: 'How the price compares to others like it.',
    title: 'How good is this price?',
    of: {
      entity: 'listing',
      value: `marketShare(numberIn(listing.attributes['market-price']), listing.price.amount)`,
      with: "price: { amount: 900, currency: 'EUR' }, attributes: { 'market-price': 1000 }",
      without: 'attributes: {}',
    },
    before: `/** The price in percent of what others ask. */
const marketShare = (market: number | undefined, asked: number) =>
  market ? Math.round((asked / market) * 100) : undefined;`,
    expected: 90,
    unit: '% of the usual price',
    highIs: 'bad',
    levels: [
      'Very good price | Well below what others ask for something like it | 0',
      'Good price | A little less than others ask | 85',
      'Fair price | About what others ask | 95',
      'High price | More than others ask. There may be a good reason for it | 108',
    ],
    empty: 'There are too few others to compare the price with',
    asks: [
      {
        name: 'market-price',
        label: 'What others ask for this',
        type: 'number',
        example: 1000,
      },
    ],
  }),
  'pricing/price-history': chart({
    doc: 'What this listing cost since it is here.',
    title: 'Price so far',
    measure: 'Price',
    axis: 'Month',
    unit: 'money',
    attribute: { name: 'price-history', label: 'Price so far' },
    rows: [
      'January | 2490',
      'February | 2490',
      'March | 2350',
      'April | 2290',
      'May | 2290',
      'June | 2190',
    ],
    empty: 'The price hasn’t changed since it is here',
  }),
  'pricing/price-alert': form({
    doc: 'Tells somebody when it costs what they want to pay.',
    title: 'Tell me when it gets cheaper',
    text: 'Name your price. We write to you once, on the day it costs that or less.',
    fields: ['price:Your price:number!', 'email:Email address:email!'],
    submit: 'Watch the price',
    done: 'We are watching it for you',
  }),

  'viewings/viewing-slots': slots({
    doc: 'When the seller has time to show it.',
    title: 'Come and see it',
    attribute: { name: 'viewing-times', label: 'Times for a viewing' },
    rows: [
      '2026-03-14 | 10:00; 10:30; 11:00',
      '2026-03-16 | 17:00; 17:45; 18:30; 19:15',
      '2026-03-17 | 08:30; 12:15',
      '2026-03-21 | 10:00; 14:00; 15:30',
    ],
    empty: 'There are no viewings at the moment. Write to the seller for one',
    choose: 'Book this viewing',
    path: 'listing/viewings/book-a-viewing',
    rowDoc: 'A day, and the times on it that are free.',
  }),
  'viewings/viewing-reminder': progress({
    entity: 'booking',
    doc: 'Somebody’s next viewing: when, where and what to bring.',
    title: 'Your next viewing',
    empty: 'You have no viewings coming up',
    whenEmpty: 'hide',
    sort: 'startsAt',
    status: 'confirmed',
    filters: "kind: 'viewing'",
    with: "kind: 'viewing', startsAt: '2030-05-04T10:00:00Z', endsAt: '2030-05-04T10:30:00Z'",
    moments: [
      ['Booked', 'bookedAt'],
      ['Viewing', 'startsAt'],
    ],
    next: {
      requested: 'The seller still has to say yes.',
      confirmed:
        'Bring your ID, and take your time. You don’t have to decide there.',
    },
    linkLabel: 'Change or cancel',
  }),

  'media/video-player': player({
    doc: 'The seller’s video.',
    title: 'Watch it',
  }),
  'media/360-view': turn({
    doc: 'Turns the thing around, picture by picture.',
    title: 'Look at it from all sides',
  }),

  'condition/condition-summary': scale({
    doc: 'How used it is, in the words of the market.',
    title: 'Condition',
    attribute: {
      name: 'condition',
      label: 'Condition',
      type: 'choice',
      options: ['For parts', 'Used', 'Good', 'Like new', 'New'].map(
        (label) => ({
          value: label,
          label,
        }),
      ),
    },
    example: 'Good',
    highIs: 'good',
    levels: [
      'For parts | Doesn’t work, or not all of it',
      'Used | Works, and shows its age',
      'Good | Works as it should, with small marks from use',
      'Like new | Hardly used. You have to look for marks',
      'New | Never used, in its packaging',
    ],
  }),
  'condition/inspection-badge': badge({
    doc: 'Says that somebody who knows about it has looked at it.',
    title: 'Inspected',
    icon: 'shield',
    attribute: { name: 'checks', label: 'Inspections' },
    columns:
      'name:What was checked|text:What came out|by:Checked by|day:Day:day',
    rows: [
      'Inspected on 42 points | Two small remarks, nothing that needs repair | Orrin Test House | 2026-02-11',
      'Serial number checked | Not reported as stolen | Orrin Test House | 2026-02-11',
      'Safe to use | Passed the electrical test | Harlow & Pike | 2026-01-20',
    ],
    empty: 'Nobody has inspected this one yet',
  }),

  'availability/stock-level': scale({
    doc: 'How many are left, without rushing anybody.',
    title: 'Availability',
    of: {
      entity: 'listing',
      value: 'listing.quantity',
      with: 'quantity: 12',
    },
    expected: 12,
    unit: 'left',
    highIs: 'good',
    levels: [
      'Sold out | Sellers often get more. Save it, and we tell you | 0',
      'Almost gone | There are only a few left | 1',
      'Available | Ready to be sent | 5',
      'Plenty | Enough for everybody | 25',
    ],
  }),
  'availability/availability-calendar': days({
    doc: 'When it is free, for things people borrow, rent or book.',
    title: 'When it is free',
    attribute: { name: 'taken-days', label: 'Days it is taken' },
    rows: ['2026-03-12 | 2026-03-16', '2026-03-27 | 2026-03-29'],
    path: 'purchase/reservations/reserve',
  }),

  'variants/variant-picker': variantPicker,

  'location/map': map({
    from: 'listing',
    doc: 'About where it is. The exact place is between buyer and seller.',
    title: 'Where it is',
    attribute: { name: 'around-here', label: 'What is close by' },
    columns: 'name:What|distance:Distance in km:number|text:Note',
    rows: [
      'Central station | 1.2 | Trains every ten minutes',
      'Old market | 0.6 | Parking next to it',
      'Ring road | 3.4 | Exit 12',
    ],
  }),
  'location/distance': check({
    doc: 'Whether it can be brought or picked up where somebody lives.',
    title: 'Does it come to you?',
    ask: 'Your town or postcode',
    submit: 'Check',
    attribute: { name: 'delivers-to', label: 'Where it can be brought' },
    columns: 'name:Place|note:How',
    rows: [
      'Northford 48100 | Brought to your door, 2 to 3 days',
      'Eastmere 48220 | Brought to your door, 3 to 4 days',
      'Lower Quay 48900 | Only to pick up, about 25 km from here',
    ],
    examples: ['Northford', '48220', 'Lower Quay'],
    fits: 'Yes, it comes to {answer}',
    fails: 'The seller doesn’t say anything about {answer}. Ask them',
    empty: 'The seller hasn’t said where it can be brought',
  }),
};
