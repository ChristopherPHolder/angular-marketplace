/** What the widgets show that people buy, bid and pay with. */
import { check, form } from '../families/asking.mjs';
import { about } from '../families/about.mjs';
import { calculator, plans } from '../families/choosing.mjs';
import { collection } from '../families/collection.mjs';
import { steps } from '../families/reading.mjs';
import { action, counter, notice, progress } from '../families/telling.mjs';
import {
  auctionCountdown,
  bagSummary,
  bidBox,
  buyBox,
  orderSummary,
} from './own/purchase.mjs';

/** Offers whose price comes from the listing the page is about. */
const PRICED = (rowDoc, offers) => (at) => {
  const base = about(at, 'listing', {
    with: "price: { amount: 900, currency: 'EUR' }",
  });
  return {
    base: {
      ...base,
      inputs: [],
    },
    rowDoc,
    members: `  protected readonly plans = computed((): readonly ${at.name}Plan[] => {
    const amount = this.listing.hasValue() ? (this.listing.value()?.price.amount ?? 0) : 0;
    return [
      ${offers.join(',\n      ')},
    ];
  });`,
  };
};

export const PURCHASE = {
  'bag/buy-box': buyBox,
  'bag/bag-summary': bagSummary,
  'bag/bag-button': counter({
    doc: 'The way to the bag, with how much is in it.',
    title: 'Your bag',
    counts: [
      {
        name: 'bag',
        label: 'Bag',
        icon: 'bag',
        path: 'purchase/bag',
        signal: 'this.store.count()',
      },
    ],
    expected: {
      seed: '{}',
      arrange: `const bag = TestBed.inject(BagStore);
    bag.add('demo:1', 2);
    bag.add('demo:2');`,
      counts: [3],
    },
  }),
  'bag/saved-for-later': collection({
    entity: 'listing',
    doc: 'What somebody took out of the bag to think about.',
    title: 'Kept for later',
    empty: 'You have kept nothing for later',
    whenEmpty: 'hide',
    kept: {
      call: 'this.store.savedForLater()',
      arrange: `const kept = TestBed.inject(BagStore);
    ['demo:1', 'demo:2', 'demo:3', 'demo:4'].forEach((id) => kept.moveToLater(id));`,
    },
  }),

  'offers/offer-button': action({
    doc: 'For who would buy it for a little less. Only where the seller is open to that.',
    icon: 'tag',
    label: 'Make an offer',
    text: 'The seller answers within two days. You only pay when they say yes.',
    action: 'offer.start',
    injects: `  private readonly listing = inject(OffersStore).listing(() => this.listingId);`,
    when: `this.actions.isAvailable('offer.start') &&
    this.listing.value()?.saleMode === 'offers' &&
    this.listing.value()?.status === 'live'`,
    seed: '{ listings: [listing] }',
    fixtures:
      "const listing = listingMother.build({ id: 'demo:1', status: 'live', saleMode: 'offers' });",
    testing: ['entities/listing/testing'],
    tests: [
      `  it('isn’t there where the price is fixed', async () => {
    mountOfferButton({ seed: { listings: [{ ...listing, saleMode: 'fixed-price' }] } });
    const repository = TestBed.inject(ListingRepositoryFake);

    await expect.poll(() => repository.getListings()).toHaveLength(1);
    expect(screen.queryByRole('button')).toBeNull();
  });`,
    ],
  }),
  'offers/offer-status': progress({
    entity: 'offer',
    of: 'listing',
    doc: 'Where somebody’s own offer stands, and whose turn it is.',
    title: 'Your offer',
    empty: 'You haven’t offered anything yet',
    whenEmpty: 'hide',
    sort: '-madeAt',
    status: 'open',
    with: "listingName: 'Road bike'",
    moments: [
      ['Offered', 'madeAt'],
      ['Valid until', 'expiresAt'],
    ],
    next: {
      open: 'The seller has two days to answer.',
      countered: 'The seller would take a little more. It is your turn.',
      accepted: 'They said yes. Pay within two days to keep it.',
      declined: 'They said no. You can try once more with a higher one.',
    },
  }),

  'auctions/bid-box': bidBox,
  'auctions/countdown': auctionCountdown,
  'auctions/bid-history': collection({
    entity: 'bid',
    of: 'listing',
    doc: 'Who bid what, the highest first.',
    title: 'Bids so far',
    empty: 'Nobody has bid yet. The first one leads',
    whenEmpty: 'say',
    sort: '-amount',
    with: "listingId: 'demo:1'",
    count: 8,
  }),

  'checkout/order-summary': orderSummary,
  'checkout/express-checkout': action({
    doc: 'Straight to paying, for who has made up their mind. From a listing, it goes into the bag first.',
    icon: 'credit-card',
    label: 'Buy it now',
    text: 'With the card or wallet you used last. You check everything before you pay.',
    about: null,
    injects: `  private readonly actions = inject(Actions);
  private readonly listing = this.store.listing(() => this.widget.context['listingId']);
  private readonly chosen = readFromPage(CHOSEN_VARIANT);
  private readonly howMany = readFromPage(CHOSEN_QUANTITY);`,
    when: "this.actions.isAvailable('checkout.start')",
    run: `{
      const listingId = this.widget.context['listingId'];
      const listing = this.listing.hasValue() ? this.listing.value() : undefined;
      const variant = chosenVariant(listing, this.chosen())?.id;
      const quantity = this.howMany();
      if (listingId) {
        await this.actions.run({
          name: 'bag.add',
          params: { listingId, ...(quantity && { quantity: String(quantity) }), ...(variant && { variant }) },
        });
      }
      await this.actions.run({ name: 'checkout.start', params: {} });
    }`,
    testing: ['entities/listing/testing'],
    providers: ['provideActionsFake()'],
    testDone:
      "expect(TestBed.inject(ActionsFake).ran()).toEqual([{ name: 'checkout.start', params: {} }]);",
    tests: [
      `  it('takes along what the page is about', async () => {
    const attributes = { variants: ['Size=M | 3', 'Size=L | 2'] };
    mountExpressCheckout({
      context: { listingId: 'demo:4' },
      seed: { listings: [listingMother.build({ id: 'demo:4', attributes })] },
    });
    const page = TestBed.inject(PageState);
    page.set(CHOSEN_VARIANT, { Size: 'L' });
    page.set(CHOSEN_QUANTITY, 2);
    await TestBed.inject(ApplicationRef).whenStable();

    await userEvent.click(await screen.findByRole('button', { name: 'Buy it now' }));

    await expect.poll(() => TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'bag.add', params: { listingId: 'demo:4', quantity: '2', variant: 'l' } },
      { name: 'checkout.start', params: {} },
    ]);
  });`,
    ],
  }),

  'payments/deposit': action({
    doc: 'Keeps something for a buyer who can’t pay all of it yet.',
    icon: 'lock',
    label: 'Pay a deposit',
    text: 'Ten percent now, and nobody else can buy it for seven days. You get it back if it isn’t as described.',
    injects: `  private readonly session = inject(Session);
  private readonly listing = this.store.listing(() => this.listingId);`,
    when: 'this.listing.hasValue()',
    run: `{
      const { price } = this.listing.value() ?? { price: { amount: 0, currency: 'EUR' } };
      await this.store.pay({
        payerId: this.session.user()?.id ?? '',
        purpose: 'deposit',
        amount: { ...price, amount: Math.round(price.amount / 10) },
        method: 'card',
        methodText: 'The card you used last',
      });
    }`,
    done: 'It is yours for seven days',
    seed: '{ payments: [], listings: [listing] }',
    fixtures:
      "const listing = listingMother.build({ id: 'demo:1', price: { amount: 900, currency: 'EUR' } });",
    testing: ['entities/listing/testing', 'entities/payment/testing'],
    testDone:
      "expect(TestBed.inject(PaymentRepositoryFake).getPayments()).toMatchObject([{ purpose: 'deposit', amount: { amount: 90 } }]);",
  }),
  'payments/installment-picker': plans({
    doc: 'What it costs a month, for who would rather pay in parts.',
    title: 'Pay in parts',
    best: 0,
    choose: 'Pay like this',
    path: 'purchase/checkout',
    feed: PRICED('One way to pay in parts, at the price of today.', [
      "{ name: '3 months', price: Math.round(amount / 3), text: 'Costs nothing extra', includes: 'The first part today; Pay the rest any time' }",
      "{ name: '6 months', price: Math.round((amount * 1.02) / 6), text: 'Two percent on top', includes: 'The first part in 30 days; Pay the rest any time' }",
      "{ name: '12 months', price: Math.round((amount * 1.06) / 12), text: 'Six percent on top', includes: 'The first part in 30 days; Pay the rest any time; Skip one month' }",
    ]),
    rows: [
      '3 months | 300 | Costs nothing extra | The first part today; Pay the rest any time',
      '6 months | 153 | Two percent on top | The first part in 30 days; Pay the rest any time',
      '12 months | 80 | Six percent on top | The first part in 30 days; Pay the rest any time; Skip one month',
    ],
  }),

  'vouchers/voucher-field': form({
    doc: 'A code that makes something cheaper.',
    title: 'Do you have a code?',
    text: 'One code for each order. It counts for everything that isn’t reduced already.',
    fields: ['code:Your code:text!'],
    submit: 'Use it',
    done: 'It works. The checkout shows what you save',
    free: true,
  }),
  'vouchers/voucher-banner': notice({
    as: 'bar',
    doc: 'A code everybody may use, on top of the page.',
    title: 'Ten percent off your first order',
    text: 'Use the code HELLO10 at the checkout.',
    link: { label: 'All codes', path: 'purchase/vouchers' },
  }),
  'gift-cards/gift-card-balance': check({
    doc: 'Whether a gift card is one of ours, and how to use it.',
    title: 'Do you have a gift card?',
    ask: 'The code on the back',
    answer: `(asked) => {
  const code = asked.replace(/[\\s-]/g, '').toUpperCase();
  return /^GC[A-Z0-9]{8}$/.test(code)
    ? { isGood: true, note: 'Type it in at the checkout. What is left stays on the card.' }
    : undefined;
}`,
    examples: ['GC-7K2M-90QX'],
    bad: 'HELLO',
    fits: '{answer} is one of our gift cards',
    fails: '{answer} isn’t one of ours. They start with GC and have ten signs',
  }),
  'reservations/reserve-button': action({
    doc: 'Keeps something until somebody has made up their mind.',
    icon: 'calendar',
    label: 'Reserve it',
    text: 'The seller holds it for you, and nobody else can buy it meanwhile.',
    path: 'purchase/reservations/reserve',
  }),
  'subscriptions/subscribe-and-save': plans({
    doc: 'For what people buy again and again: cheaper when it comes by itself.',
    title: 'Let it come by itself',
    per: 'each time',
    best: 1,
    choose: 'Subscribe',
    path: 'purchase/checkout',
    feed: PRICED('How often it comes, at the price of today.', [
      "{ name: 'Every two weeks', price: Math.round(amount * 0.9), text: 'For what runs out quickly', includes: 'Ten percent less; Skip one whenever you like' }",
      "{ name: 'Every month', price: Math.round(amount * 0.93), text: 'What fits most people', includes: 'Seven percent less; Skip one whenever you like' }",
      "{ name: 'Every three months', price: Math.round(amount * 0.95), text: 'For what lasts a while', includes: 'Five percent less; Skip one whenever you like' }",
    ]),
    rows: [
      'Every two weeks | 810 | For what runs out quickly | Ten percent less; Skip one whenever you like',
      'Every month | 837 | What fits most people | Seven percent less; Skip one whenever you like',
      'Every three months | 855 | For what lasts a while | Five percent less; Skip one whenever you like',
    ],
  }),
  'escrow/escrow-explainer': steps({
    doc: 'Why the money is safe until both sides are happy.',
    title: 'We keep your money until all is well',
    rowsLabel: 'Steps',
    rows: [
      'You pay us | Not the seller. They see that the money is there, and send it.',
      'You have a look | You have three days once it is with you. Tell us when something is wrong.',
      'The seller gets paid | When you say all is well, or when the three days are over.',
    ],
  }),
  'contracts/contract-status': progress({
    entity: 'order',
    doc: 'How far the contract about somebody’s newest order is.',
    title: 'Your contract',
    empty: 'You have no contracts yet',
    whenEmpty: 'hide',
    way: ['placed', 'paid', 'delivered'],
    status: 'placed',
    linkLabel: 'Read the contract',
    moments: [['Ordered', 'placedAt']],
    next: {
      placed: 'The seller has signed. Read it, and put your name below.',
      paid: 'Both of you have signed. Each has a copy in their e-mail.',
      delivered: 'Both sides kept their word. It stays here for ten years.',
    },
  }),
  'taxes/tax-estimate': calculator({
    doc: 'What of a price goes to the state.',
    title: 'How much of it is tax?',
    fields: [
      'price:Price with tax:money:250:10:5000:10',
      'rate:Tax where you live:%:19:0:27',
    ],
    results: ['tax:Tax in it:money', 'net:Price without tax:money'],
    body: `const net = price / (1 + rate / 100);
const tax = price - net;`,
    other: { rate: 25 },
    hint: 'What you pay in the end stands in the checkout.',
  }),
  'taxes/import-duties': calculator({
    doc: 'What comes on top when something crosses a border.',
    title: 'Does it come from abroad?',
    fields: [
      'value:What it costs:money:400:10:5000:10',
      'delivery:Delivery:money:25:0:500:5',
      'duty:Duty:%:4:0:20',
      'rate:Tax where you live:%:19:0:27',
    ],
    results: [
      'total:All together:money',
      'duties:Duties:money',
      'tax:Tax at the border:money',
    ],
    body: `// Below 150, the border asks for tax only.
const duties = value > 150 ? ((value + delivery) * duty) / 100 : 0;
const tax = ((value + delivery + duties) * rate) / 100;
const total = value + delivery + duties + tax;`,
    other: { value: 100 },
    hint: 'Rates differ by country and by what it is. This is what to expect, not the bill.',
  }),
};
