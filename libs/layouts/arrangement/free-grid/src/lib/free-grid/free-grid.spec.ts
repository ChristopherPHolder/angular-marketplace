import { screen } from '@testing-library/dom';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { placeBelow } from '../free-grid-options';
import { FreeGrid } from './free-grid';

describe(FreeGrid, () => {
  it('orders the widgets by their place, so the keyboard follows the eye', async () => {
    mountArrangement(FreeGrid, ['map', 'price', 'photos'], {
      options: {
        places: [
          { column: 1, row: 4, width: 12, height: 2 },
          { column: 9, row: 1, width: 4, height: 3 },
          { column: 1, row: 1, width: 8, height: 3 },
        ],
      },
    });

    await expect.poll(readVisible).toEqual(['photos', 'price', 'map']);
  });

  it('puts a widget without a place below the others', async () => {
    mountArrangement(FreeGrid, ['photos', 'price'], {
      options: {
        places: [{ column: 1, row: 1, width: 8, height: 3 }],
      },
    });

    await expect.poll(() => getStyle('price', '--row')).toBe('4');
    expect(getStyle('price', '--width')).toBe('12');
  });

  it('never lets a widget stick out of the grid', async () => {
    mountArrangement(FreeGrid, ['map'], {
      options: { places: [{ column: 9, row: 1, width: 12, height: 2 }] },
    });

    await expect.poll(() => getStyle('map', '--width')).toBe('4');
  });

  it('adds a place below the others', () => {
    const first = { column: 1, row: 1, width: 12, height: 3 };

    expect(placeBelow([first])).toEqual({
      column: 1,
      row: 4,
      width: 6,
      height: 2,
    });
  });

  function getStyle(label: string, name: string) {
    const cell = screen.getByText(`the ${label}`).parentElement;
    return cell?.style.getPropertyValue(name);
  }
});
