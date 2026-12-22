import { screen } from '@testing-library/dom';
import { mountArrangement } from '@marketplace/core/layout/testing';
import { bentoTiles } from '../bento-tiles';
import { Bento } from './bento';

describe(Bento, () => {
  it.each([1, 2, 3, 4, 5, 6, 7, 8, 9, 13])(
    'fills whole rows of four with %i widgets',
    (count) => {
      const tiles = bentoTiles(count);

      const cells = tiles.reduce(
        (sum, tile) => sum + tile.columns * tile.rows,
        0,
      );
      expect(tiles).toHaveLength(count);
      expect(cells % 4).toBe(0);
    },
  );

  it('makes the first widget the largest', async () => {
    mountArrangement(Bento, ['sale', 'new', 'shoes', 'bags']);

    await expect.poll(() => getSize('sale')).toBe('2x2');
    expect(getSize('new')).toBe('2x1');
    expect(getSize('bags')).toBe('1x1');
  });

  function getSize(label: string) {
    const style = screen.getByText(`the ${label}`).parentElement?.style;
    return `${style?.getPropertyValue('--columns')}x${style?.getPropertyValue('--rows')}`;
  }
});
