import { layouts } from '@marketplace/layouts/registration';
import { IN_SIGHT, menuFor } from './menu-for';

describe(menuFor, () => {
  it('knows only frames that exist', () => {
    const frames = layouts
      .filter(({ kind }) => kind === 'frame')
      .map(({ name }) => name);

    expect(frames).toEqual(expect.arrayContaining(Object.keys(IN_SIGHT)));
  });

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
