import { pathOf } from './path-of';

describe(pathOf, () => {
  it('leaves out what somebody searched for', () => {
    expect(pathOf('/homes/search?q=near+my+doctor')).toBe('/homes/search');
  });

  it('leaves out the fragment', () => {
    expect(pathOf('/homes/listing/42#reviews')).toBe('/homes/listing/42');
  });

  it('always has a path', () => {
    expect(pathOf('?token=secret')).toBe('/');
  });
});
