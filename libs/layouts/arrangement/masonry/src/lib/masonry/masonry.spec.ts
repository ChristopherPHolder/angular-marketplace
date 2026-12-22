import { screen } from '@testing-library/dom';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Masonry } from './masonry';

describe(Masonry, () => {
  it('shows all widgets in order, each once', async () => {
    mountArrangement(Masonry, ['boots', 'coat', 'scarf']);

    await expect.poll(readVisible).toEqual(['boots', 'coat', 'scarf']);
  });

  it('hands what the market chose to CSS', async () => {
    mountArrangement(Masonry, ['boots'], {
      options: { columnWidth: 320, onPhone: 'stack' },
    });

    await expect
      .poll(() => getWall()?.style.getPropertyValue('--column-width'))
      .toBe('320px');
    expect(getWall()?.classList).toContain('stack');
  });

  function getWall() {
    return screen.getByText('the boots').closest<HTMLElement>('.wall');
  }
});
