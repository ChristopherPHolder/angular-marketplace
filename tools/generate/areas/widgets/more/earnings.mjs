/** What the widgets about a seller’s money show. */
import { check } from '../../families/asking.mjs';
import { stat } from '../../families/numbers.mjs';
import { notice, progress } from '../../families/telling.mjs';

export default {
  'balance/balance-card': stat({
    doc: 'What a seller has earned, and what is still on its way.',
    title: 'Your balance',
    injects: `  private readonly payments = this.store.list(() => ({ sort: '-createdAt', pageSize: 100 }));`,
    counts: [
      [
        'Paid to you',
        `computed(() => (this.payments.hasValue() ? (this.payments.value()?.items ?? []) : []).filter(({ status }) => status === 'paid').reduce((sum, { amount }) => sum + amount.amount, 0))`,
      ],
      [
        'Still on its way',
        `computed(() => (this.payments.hasValue() ? (this.payments.value()?.items ?? []) : []).filter(({ status }) => status === 'pending' || status === 'authorized').reduce((sum, { amount }) => sum + amount.amount, 0))`,
      ],
    ],
    expected: {
      seed: "{ payments: paymentMother.list(3, { status: 'paid', amount: { amount: 40, currency: 'EUR' } }) }",
      value: 120,
    },
    testing: ['entities/payment/testing'],
  }),
  'payouts/next-payout': progress({
    entity: 'payout',
    doc: 'The next money that goes out to the seller, and how far it is.',
    title: 'Your next payout',
    empty: 'No payout is planned',
    status: 'scheduled',
    way: ['scheduled', 'sent', 'paid'],
    moments: [
      ['Planned', 'createdAt'],
      ['Arrives', 'arrivesAt'],
    ],
    linkLabel: 'All about it',
    next: {
      scheduled: 'It goes out on the planned day.',
      sent: 'Your bank has it. This can take two days.',
    },
  }),
  'fees/fee-estimate': check({
    doc: 'What the marketplace keeps of a sale, before anything is listed.',
    title: 'What would you pay?',
    ask: 'Price you would ask',
    examples: ['250', '40'],
    fits: 'We keep 8 percent of {answer}',
    fails: 'Type a price as a number, not {answer}',
    answer: `(asked) => {
  const price = Number(asked);
  return price > 0 ? { isGood: true, note: \`\${Math.round(price * 8) / 100}\` } : undefined;
}`,
  }),
  'seller-credit/credit-offer': notice({
    doc: 'Money ahead of the sales, for sellers who have sold for a while.',
    title: 'Money for your next stock',
    text: 'Get an advance now and pay it back from what you sell.',
    tone: 'success',
    link: { label: 'See the offer', path: 'earnings/seller-credit' },
  }),
};
