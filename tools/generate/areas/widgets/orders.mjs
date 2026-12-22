/** What the widgets show that keep an eye on what somebody bought. */
import { several } from '../families/about.mjs';
import { chart, scale } from '../families/numbers.mjs';
import { map } from '../families/seeing.mjs';
import { action, badge, counter, progress } from '../families/telling.mjs';

/** In a test, something that arrived so many days ago. */
const ARRIVED = (days) =>
  `status: 'delivered', expectedAt: new Date(Date.now() - ${days} * 86_400_000).toISOString()`;

export const ORDERS = {
  'overview/waiting-for-you': counter({
    doc: 'Orders somebody has to do something about, or can look forward to.',
    title: 'Your orders right now',
    counts: [
      {
        name: 'ready',
        label: 'Ready for pickup',
        icon: 'store',
        path: 'orders/history',
        count: "this.store.count({ status: 'ready' })",
      },
      {
        name: 'shipped',
        label: 'On its way',
        icon: 'truck',
        path: 'orders/history',
        count: "this.store.count({ status: 'shipped' })",
      },
      {
        name: 'placed',
        label: 'Waiting for your payment',
        icon: 'credit-card',
        path: 'orders/history',
        count: "this.store.count({ status: 'placed' })",
      },
    ],
    testing: ['entities/order/testing'],
    expected: {
      seed: "{ orders: [...orderMother.list(2, { status: 'ready' }), orderMother.build({ id: 'demo:9', status: 'placed' })] }",
      counts: [2, 0, 1],
    },
  }),
  'overview/spending-summary': chart({
    doc: 'What somebody’s last orders cost, one after the other.',
    title: 'What you spent lately',
    measure: 'Total',
    axis: 'Day',
    unit: 'money',
    rows: ['Jan 5, 2026 | 40', 'Feb 9, 2026 | 310', 'Mar 2, 2026 | 85'],
    feed: (at) => ({
      base: {
        ...several(at, 'order', {
          request: "{ sort: '-placedAt', pageSize: 12 }",
          empty: 'You haven’t ordered anything yet',
          seed: '{ orders }',
          fixtures: `const orders = [
  orderMother.build({ id: 'demo:1', placedAt: '2026-01-05T10:00:00Z', total: { amount: 40, currency: 'EUR' } }),
  orderMother.build({ id: 'demo:2', placedAt: '2026-02-09T10:00:00Z', total: { amount: 310, currency: 'EUR' } }),
  orderMother.build({ id: 'demo:3', placedAt: '2026-03-02T10:00:00Z', total: { amount: 85, currency: 'EUR' } }),
];`,
        }),
        inputs: [],
      },
      rowDoc: 'One order, by the day it was placed.',
      members: `  private readonly texts = inject(Texts);
  protected readonly rows = computed((): readonly ${at.name}Point[] => {
    const orders = this.orders.hasValue() ? (this.orders.value()?.items ?? []) : [];
    return orders
      .map(({ placedAt, total }) => ({ label: this.texts.date(placedAt), value: total.amount }))
      .toReversed();
  });`,
    }),
  }),

  'protection/protection-badge': badge({
    doc: 'What the market promises to everybody who buys here.',
    title: 'Every order is protected',
    rows: [
      'It comes, or you get your money back | When nothing has arrived a week after the last day we named, tell us.',
      'It is what the seller said | When it isn’t, you send it back, and we pay for the parcel.',
      'Somebody decides | When you and the seller don’t agree, we look at both sides within five days.',
    ],
  }),

  'history/latest-order': progress({
    entity: 'order',
    doc: 'Somebody’s newest order, and how far it is.',
    title: 'Your last order',
    empty: 'You haven’t ordered anything yet',
    whenEmpty: 'hide',
    status: 'shipped',
    way: ['placed', 'paid', 'preparing', 'shipped', 'delivered'],
    moments: [
      ['Ordered', 'placedAt'],
      ['Expected', 'expectedAt'],
    ],
    linkLabel: 'All about it',
    next: {
      placed: 'Pay it, and the seller starts right away.',
      paid: 'The seller has your order and packs it now.',
      preparing: 'It is nearly ready to leave.',
      ready: 'You can pick it up. Bring the number of the order.',
      shipped: 'It is on the road. Somebody should be at home.',
      delivered: 'Have a good look at it. You have 30 days to send it back.',
      returned: 'The seller has it back. Your money follows.',
      cancelled: 'It won’t come, and you don’t pay for it.',
    },
  }),

  'delivery/delivery-estimate': progress({
    entity: 'shipment',
    doc: 'When the next parcel comes, and where it is until then.',
    title: 'Your next parcel',
    empty: 'Nothing is on its way to you',
    whenEmpty: 'hide',
    status: 'out-for-delivery',
    way: ['preparing', 'sent', 'out-for-delivery', 'delivered'],
    moments: [
      ['Sent', 'sentAt'],
      ['Expected', 'expectedAt'],
    ],
    linkLabel: 'Follow it',
    next: {
      preparing: 'The seller packs it now.',
      sent: 'It is on its way to a depot near you.',
      delayed: 'It takes a little longer. We watch it for you.',
      'out-for-delivery': 'It is in the van. It comes before eight tonight.',
      delivered: 'It is with you, or with a neighbour.',
      returned: 'Nobody was there, so it went back. Write to the seller.',
      lost: 'We can’t find it. Your money is on its way back.',
    },
  }),
  'delivery/pickup-points': map({
    doc: 'Where parcels can wait for people who aren’t at home.',
    title: 'Pick it up nearby',
    rowsLabel: 'Pickup points',
    rows: [
      'Harlow Station | 53.5528 | 10.0067 | Lockers, open day and night',
      'Tidewater Books | 53.5503 | 9.9631 | Monday to Saturday, nine to seven',
      'Eastmere Market Hall | 53.5614 | 10.0351 | Every day until nine',
      'Lower Quay Kiosk | 53.5446 | 9.9812 | Every day, seven to eleven',
    ],
  }),

  'returns/return-eligibility': scale({
    doc: 'Whether somebody can still send an order back, and for how long.',
    title: 'Can you send it back?',
    of: {
      entity: 'order',
      value: 'daysToReturn(order)',
      with: ARRIVED(10),
      without: "status: 'cancelled'",
    },
    before: `const DAYS_TO_RETURN = 30;
/** Counted from the day it arrived. Undefined for what never came. */
const daysToReturn = ({ status, placedAt, expectedAt = placedAt }: Order) => {
  if (status === 'cancelled' || status === 'returned') return undefined;
  const last = Date.parse(expectedAt) + DAYS_TO_RETURN * 86_400_000;
  return Math.min(DAYS_TO_RETURN, Math.max(0, Math.ceil((last - Date.now()) / 86_400_000)));
};`,
    expected: 20,
    unit: 'days left',
    highIs: 'good',
    levels: [
      'Too late | The 30 days are over. When something broke, look at the warranty | 0',
      'Hurry a little | Put it in the post before the last day is over | 1',
      'Take your time | Unpack it, try it, and decide then | 8',
    ],
    empty: 'This order can’t be sent back',
  }),
  'refunds/refund-status': progress({
    entity: 'payment',
    doc: 'Where the money is that comes back to somebody.',
    title: 'Your refund',
    empty: 'No money is on its way back to you',
    whenEmpty: 'hide',
    filters: "status: 'refunded'",
    status: 'refunded',
    way: ['paid', 'partly-refunded', 'refunded'],
    moments: [['Paid', 'createdAt']],
    linkLabel: 'See the refund',
    next: {
      refunded: 'We sent it. Banks take up to three days to show it.',
    },
  }),
  'claims/claim-status': progress({
    entity: 'claim',
    of: 'order',
    doc: 'Somebody’s newest claim, and who has to do something now.',
    title: 'Your claim',
    empty: 'You have no claims. Good',
    whenEmpty: 'hide',
    status: 'waiting-for-seller',
    way: ['open', 'waiting-for-seller', 'escalated', 'decided'],
    moments: [
      ['Opened', 'openedAt'],
      ['Answer by', 'answerBy'],
    ],
    linkLabel: 'Open the claim',
    next: {
      open: 'We have it, and pass it on to the seller.',
      'waiting-for-seller': 'The seller has three days. After that, we decide.',
      'waiting-for-buyer':
        'We have a question for you. Open the claim to answer.',
      escalated: 'One of us reads everything now, and decides within two days.',
      decided: 'It is decided. Open the claim to see how.',
    },
  }),
  'cancellations/cancel-button': action({
    doc: 'Calls an order off, as long as nobody has sent it.',
    icon: 'close',
    label: 'Cancel this order',
    text: 'It hasn’t left yet, so you get all your money back.',
    path: 'orders/cancellations',
    about: 'orderId',
    injects: '  private readonly order = this.store.one(() => this.orderId);',
    when: "['placed', 'paid', 'preparing'].includes((this.order.hasValue() && this.order.value()?.status) || '')",
    seed: "{ orders: [orderMother.build({ id: 'demo:1', status: 'paid' })] }",
    testing: ['entities/order/testing'],
    tests: [
      `  it('isn’t there once the order is on its way', async () => {
    mountCancelButton({ seed: { orders: [orderMother.build({ id: 'demo:1', status: 'shipped' })] } });
    const repository = TestBed.inject(OrderRepositoryFake);

    await expect.poll(() => repository.getOrders()).toHaveLength(1);
    expect(screen.queryByRole('link')).toBeNull();
  });`,
    ],
  }),
  'handover/handover-status': progress({
    entity: 'order',
    doc: 'For what people fetch themselves: what is left to do until it is theirs.',
    title: 'Meeting the seller',
    empty: 'You have nothing to pick up',
    whenEmpty: 'hide',
    filters: "deliveryMode: 'pickup'",
    with: "deliveryMode: 'pickup'",
    status: 'ready',
    way: ['paid', 'preparing', 'ready', 'delivered'],
    moments: [['Ordered', 'placedAt']],
    path: 'orders/handover',
    linkLabel: 'What to check',
    next: {
      paid: 'Agree with the seller on a day.',
      preparing: 'The seller gets it ready, with its papers.',
      ready: 'Bring your ID, and go through the list together before you sign.',
      delivered: 'It is yours. Keep the papers in a safe place.',
    },
  }),
  'warranties/warranty-status': scale({
    doc: 'How long the seller still answers for what breaks.',
    title: 'Your warranty',
    of: {
      entity: 'order',
      value: 'monthsCovered(order)',
      with: ARRIVED(300),
      without: "status: 'cancelled'",
    },
    before: `const MONTH = 30.44 * 86_400_000;
/** Two years from the day it arrived. Undefined for what never came. */
const monthsCovered = ({ status, placedAt, expectedAt = placedAt }: Order) =>
  status === 'cancelled' || status === 'returned'
    ? undefined
    : Math.max(0, Math.round(24 - (Date.now() - Date.parse(expectedAt)) / MONTH));`,
    expected: 14,
    unit: 'months left',
    highIs: 'good',
    levels: [
      'Over | The two years are over. A workshop may still help | 0',
      'Nearly over | Look it over now, and tell us when something is wrong | 1',
      'Covered | When it breaks, the seller repairs it or sends a new one | 4',
    ],
    empty: 'There is no warranty on this order',
  }),
};
