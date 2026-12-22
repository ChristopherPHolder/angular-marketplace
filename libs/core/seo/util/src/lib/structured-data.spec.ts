import {
  ProductOffer,
  describeBreadcrumbs,
  describeOffer,
  toScriptText,
} from './structured-data';

const COMET: ProductOffer = {
  name: 'Comet',
  url: 'https://shop.example/sneakers/listing/demo:1',
  price: { amount: 120, currency: 'EUR' },
  isAvailable: true,
};

describe(describeOffer, () => {
  it('says what it costs and whether it can be bought', () => {
    expect(describeOffer(COMET)).toMatchObject({
      '@type': 'Product',
      name: 'Comet',
      offers: {
        price: '120.00',
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
      },
    });
  });

  it('claims no rating before the first review', () => {
    const offer = describeOffer({ ...COMET, rating: { average: 0, count: 0 } });

    expect(offer['aggregateRating']).toBeUndefined();
  });
});

describe(describeBreadcrumbs, () => {
  it('counts from one', () => {
    const steps = [{ name: 'Shoes', url: 'https://shop.example/shoes' }];

    expect(describeBreadcrumbs(steps)['itemListElement']).toEqual([
      expect.objectContaining({ position: 1, name: 'Shoes' }),
    ]);
  });
});

describe(toScriptText, () => {
  it('keeps a title from ending the script, and still says the same', () => {
    const name = '</script><script>alert(1)</script>';

    const text = toScriptText(describeOffer({ ...COMET, name }));

    expect(text).not.toContain('<');
    expect(JSON.parse(text)).toMatchObject({ name });
  });
});
