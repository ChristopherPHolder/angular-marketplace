import { expandModules } from './expand-modules';

describe(expandModules, () => {
  it('adds what is always on', () => {
    expect(expandModules([])).toContain('listing/details');
    expect(expandModules([])).not.toContain('purchase/bag');
  });

  it('adds what a module needs, and what that needs', () => {
    expect(expandModules(['purchase/checkout'])).toEqual(
      expect.arrayContaining(['purchase/payments', 'purchase/taxes']),
    );
  });

  it('knows whole areas, and ignores what does not exist', () => {
    const modules = expandModules(['blocks/*', 'product/spaceships']);

    expect(modules).toContain('blocks/heroes');
    expect(modules).not.toContain('product/spaceships');
  });
});
