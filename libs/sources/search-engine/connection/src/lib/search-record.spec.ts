import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { toSearchRecord } from './search-record';

describe(toSearchRecord, () => {
  it('makes a listing flat: words to find, numbers to compare', () => {
    const market = mergeConfiguration({
      catalog: { boat: { label: 'Rowing boat', attributes: [] } },
    });
    const listing = {
      id: 'demo:9',
      type: 'boat',
      title: 'Pellworth',
      sellerName: 'The Pier',
      categoryName: 'Boats',
      price: { amount: 480, currency: 'EUR' },
      publishedAt: '2026-03-09T12:00:00Z',
      attributes: { wood: ['Larch', 'Oak', 'Oak'], insured: false },
    };

    expect(toSearchRecord(listing, market)).toEqual({
      objectId: 'demo:9',
      text: 'Pellworth Rowing boat The Pier Boats Larch Oak Oak',
      phrases: ['Boats', 'The Pier', 'Pellworth'],
      words: {
        wood: ['Larch', 'Oak'],
        insured: ['false'],
        publishedAt: ['2026-03-09T12:00:00Z'],
        type: ['boat'],
        title: ['Pellworth'],
        sellerName: ['The Pier'],
        categoryName: ['Boats'],
      },
      numbers: { price: 480, publishedAt: 1773057600000 },
    });
  });
});
