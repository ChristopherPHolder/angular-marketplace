import { moduleOf } from './widget-definition';

describe(moduleOf, () => {
  it('names the domain a widget belongs to', () => {
    expect(moduleOf('listing/details/gallery')).toBe('listing/details');
  });
});
