import { menuFor } from './menu-for';

describe(menuFor, () => {
  it('puts tabs at the bottom of a phone, and beside the page on a desk', () => {
    expect(menuFor('bottom-tabs')).toEqual({
      arrange: 'tabs',
      whenWide: 'rail',
    });
  });

  it('is a list in frames it knows nothing about', () => {
    expect(menuFor('side-menu')).toEqual({ arrange: 'column' });
  });
});
