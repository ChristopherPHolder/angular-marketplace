import { closestTo } from './closest-to';

describe(closestTo, () => {
  it.each([
    ['bycicle', 'Bicycle'],
    ['bicicle', 'Bicycle'],
    ['bikes', 'Bike'],
  ])('knows what “%s” should be', (typed, meant) => {
    expect(closestTo(typed, ['Bakery', 'Bicycle', 'Bike'])).toBe(meant);
  });

  it('says nothing when everything else is something else', () => {
    expect(closestTo('zeppelin', ['Bicycle', 'Bike'])).toBeUndefined();
  });

  it('doesn’t correct what is right', () => {
    expect(closestTo('bike', ['Bike'])).toBeUndefined();
  });
});
