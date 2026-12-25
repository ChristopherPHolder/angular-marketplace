import {
  RecordCondition,
  fieldOf,
  isAboutMoney,
  meets,
  numberIn,
} from './record-fields';

const lamp = {
  id: 'demo:1',
  name: 'Lamp',
  price: { amount: 40, currency: 'EUR' },
  quantity: 3,
  onOrder: 2,
  reorderAt: 4,
  pictures: [],
  attributes: { color: 'red' },
  dueAt: '2020-01-01T00:00:00Z',
};

describe(fieldOf, () => {
  it('also looks inside of a field', () => {
    expect(fieldOf(lamp, 'attributes.color')).toBe('red');
    expect(fieldOf(lamp, 'seller.name')).toBeUndefined();
  });
});

describe(numberIn, () => {
  it.each([
    { names: 'price', number: 40 },
    { names: 'quantity + onOrder', number: 5 },
    { names: 'name', number: 0 },
    { names: 'missing', number: 0 },
  ])('reads $names', ({ names, number }) => {
    expect(numberIn(lamp, names)).toBe(number);
  });
});

describe(isAboutMoney, () => {
  it('tells amounts of money from other numbers', () => {
    expect(isAboutMoney([lamp], 'price')).toBe(true);
    expect(isAboutMoney([lamp], 'quantity')).toBe(false);
  });
});

describe(meets, () => {
  it.each<RecordCondition & { fits: boolean }>([
    { name: 'pictures', is: 'missing', than: '', fits: true },
    { name: 'name', is: 'there', than: '', fits: true },
    { name: 'attributes.color', is: 'the same', than: 'red', fits: true },
    { name: 'quantity', is: 'at most', than: 'reorderAt', fits: true },
    {
      name: 'quantity + onOrder',
      is: 'at most',
      than: 'reorderAt',
      fits: false,
    },
    { name: 'quantity', is: 'more than', than: '0.5 reorderAt', fits: true },
    { name: 'quantity', is: 'more than', than: '3', fits: false },
    { name: 'quantity', is: 'at least', than: '3', fits: true },
    { name: 'quantity', is: 'less than', than: '3', fits: false },
    { name: 'dueAt', is: 'at most', than: 'now', fits: true },
  ])('$name is $is $than: $fits', ({ fits, ...condition }) => {
    expect(meets(lamp, condition)).toBe(fits);
  });
});
