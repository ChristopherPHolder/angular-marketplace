import { readQuote } from './read-quote';
import { quoteWords, selectQuotes } from './select-quotes';
import type { Quote } from './quote';

const quote: Quote = {
  id: 'demo:1',
  status: 'requested',
  title: 'Loan over 36 months',
  provider: 'Fairlane Finance',
  kind: 'loan',
  customerId: 'demo:1',
  customerName: 'Somebody',
  total: { amount: 40, currency: 'EUR' },
  includes: ['Pickup'],
  createdAt: '2026-03-09T12:00:00Z',
  validUntil: '2026-03-09T12:00:00Z',
};

describe(readQuote, () => {
  it('reads what we send, and nothing else', () => {
    expect(readQuote({ ...quote, surprise: true })).toEqual(quote);
  });

  it('refuses it without title', () => {
    expect(readQuote({ ...quote, title: undefined })).toBeUndefined();
    expect(readQuote({ ...quote, status: 'made-up' })).toBeUndefined();
    expect(readQuote('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readQuote({ ...quote, monthly: Symbol() })).toEqual(quote);
  });
});

describe(selectQuotes, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...quote, id: `demo:${id}` }));
    const all = [quote, ...others];

    expect(quoteWords(quote)).toContain('Loan over 36 months');
    expect(
      selectQuotes(all, { text: 'loan', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectQuotes(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectQuotes(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
