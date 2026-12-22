import { ValueRange, priceToAsk, valueRange } from './value-range';

describe(valueRange, () => {
  it('is the middle half of what similar ones cost', () => {
    expect(valueRange([500, 100, 300, 200, 400])).toEqual({
      low: 200,
      middle: 300,
      high: 400,
      count: 5,
    });
  });

  it('takes the way in between when nobody stands there', () => {
    expect(valueRange([100, 200, 300, 400])).toMatchObject({
      low: 175,
      middle: 250,
      high: 325,
    });
  });

  it('does not follow a single dream price', () => {
    expect(valueRange([100, 200, 300, 400, 90_000])).toMatchObject({
      middle: 300,
      high: 400,
    });
  });

  it('says nothing when it knows too few', () => {
    expect(valueRange([100, 200])).toBeUndefined();
  });

  it('leaves the list as it was', () => {
    const prices = [3, 1, 2];

    valueRange(prices);

    expect(prices).toEqual([3, 1, 2]);
  });
});

describe(priceToAsk, () => {
  const RANGE: ValueRange = { low: 800, middle: 1000, high: 1240, count: 9 };

  it.each([
    ['like-new', 1250],
    ['good', 1000],
    ['used', 900],
    // 800 less the 30 % that repairs cost.
    ['needs-work', 560],
  ] as const)('is fair for something that is %s', (condition, price) => {
    expect(priceToAsk(RANGE, condition)).toBe(price);
  });

  it('is a little lower when it has to go soon', () => {
    expect(priceToAsk(RANGE, 'good', true)).toBe(920);
  });

  it.each([
    [87, 87],
    [1234, 1250],
    [437_800, 440_000],
  ])('writes %d the way people do', (middle, price) => {
    expect(priceToAsk({ ...RANGE, middle }, 'good')).toBe(price);
  });
});
