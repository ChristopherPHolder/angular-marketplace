import { askedFilters } from './asked-filters';
import { searchWithin } from './search-within';

const OFFERS = [
  {
    id: 'low',
    status: 'open',
    amount: { amount: 80 },
    madeAt: '2026-03-01T09:00:00Z',
  },
  {
    id: 'fair',
    status: 'countered',
    amount: { amount: 120 },
    madeAt: '2026-03-05T18:30:00Z',
    agent: 'Ada',
  },
  {
    id: 'high',
    status: 'declined',
    amount: { amount: 300 },
    madeAt: '2026-03-09T07:00:00Z',
  },
];

describe(askedFilters, () => {
  it.each([
    [{ status: 'open' }, ['low']],
    [{ status: 'open,countered' }, ['low', 'fair']],
    [{ amount: '100..300' }, ['fair', 'high']],
    [{ amount: '..100' }, ['low']],
    [{ madeAt: '2026-03-05..' }, ['fair', 'high']],
    [{ madeAt: '..2026-03-05' }, ['low', 'fair']],
    [{ agent: '-' }, ['low', 'high']],
    [{ status: 'open,countered', amount: '100..' }, ['fair']],
  ])('finds what %o asks for', (asked, found) => {
    expect(find(asked)).toEqual(found);
  });

  it('still finds a name with a comma or dots in it', () => {
    expect(askedFilters({ town: 'Harbour, North', name: 'Wait...' })).toEqual({
      town: ['Harbour, North', 'Harbour', ' North'],
      name: ['Wait...'],
    });
  });

  function find(asked: Record<string, string>) {
    const query = { text: '', sort: '', page: 1, filters: askedFilters(asked) };
    const { items } = searchWithin(OFFERS, query, {
      text: ({ id }) => id,
      values: (offer) => offer,
    });
    return items.map(({ id }) => id);
  }
});
