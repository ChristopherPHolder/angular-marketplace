import { deliveryCosts, isSentTo } from './delivery-costs';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(deliveryCosts, () => {
  it('follows from the country it goes to', () => {
    const lines = [
      line(20, { 'ships-to': ['home | 4 | 1 | 3', 'europe | 12 | 4 | 8'] }),
    ];

    expect(deliveryCosts(lines, { mode: 'parcel', country: 'DE' })).toEqual({
      price: euros(4),
      days: { from: 1, to: 3 },
    });
    expect(
      deliveryCosts(lines, { mode: 'parcel', country: 'PT' })?.price,
    ).toEqual(euros(12));
  });

  it('is one parcel, as dear and as slow as the worst thing in it', () => {
    const lines = [
      line(20, { 'ships-to': ['home | 4 | 1 | 9'] }),
      line(30, { 'ships-to': ['home | 7 | 2 | 3'] }),
    ];

    expect(deliveryCosts(lines, { mode: 'parcel' })).toEqual({
      price: euros(7),
      days: { from: 2, to: 9 },
    });
  });

  it('is free from the sum the seller chose', () => {
    const lines = [
      line(60, { 'ships-to': ['home | 4 | 1 | 3'], 'ships-free-from': 100 }, 2),
    ];

    expect(deliveryCosts(lines, { mode: 'parcel' })?.price).toEqual(euros(0));
    expect(
      deliveryCosts([{ ...lines[0], quantity: 1 }], { mode: 'parcel' })?.price,
    ).toEqual(euros(4));
  });

  it.each([
    ['parcel', 20, 5.9],
    ['parcel', 501, 0],
    ['freight', 20, 49],
    ['pickup', 20, 0],
    ['digital', 20, 0],
  ])(
    'as a %s worth %d costs %d where a seller says nothing',
    (mode, worth, expected) => {
      expect(
        deliveryCosts([line(worth)], { mode, country: 'PT' })?.price,
      ).toEqual(euros(expected));
    },
  );
});

describe(isSentTo, () => {
  it.each([
    ['DE', 'parcel', true],
    ['AT', 'parcel', false],
    ['AT', 'pickup', true],
  ])(
    'to %s as a %s is %s for something that stays at home',
    (country, mode, expected) => {
      const { listing } = line(20, { 'ships-to': ['home | 4 | 1 | 3'] });

      expect(isSentTo(listing, { mode, country })).toBe(expected);
    },
  );
});

function line(amount: number, attributes = {}, quantity = 1) {
  const location = {
    city: 'Lindenau',
    country: 'DE',
    coordinates: { latitude: 0, longitude: 0 },
  };
  return { listing: { attributes, location, price: euros(amount) }, quantity };
}
