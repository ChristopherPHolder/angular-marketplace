import { layouts } from '@marketplace/layouts/registration';
import { IN_SIGHT } from '@marketplace/shell/market';

describe('menus in sight', () => {
  it('are only planned for frames that exist', () => {
    const frames = layouts
      .filter(({ kind }) => kind === 'frame')
      .map(({ name }) => name);

    expect(frames).toEqual(expect.arrayContaining(Object.keys(IN_SIGHT)));
  });
});
