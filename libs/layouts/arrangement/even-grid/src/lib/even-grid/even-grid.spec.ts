import { screen } from '@testing-library/dom';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { EvenGrid } from './even-grid';

describe(EvenGrid, () => {
  it('shows all widgets in order, each once', async () => {
    mountArrangement(EvenGrid, ['shoes', 'bags', 'hats']);

    await expect.poll(readVisible).toEqual(['shoes', 'bags', 'hats']);
  });

  it('hands what the market chose to CSS', async () => {
    mountArrangement(EvenGrid, ['shoes'], {
      options: {
        minWidth: 300,
        maxColumns: 3,
        onPhone: 'swiper',
      },
    });

    await expect.poll(getCells).toMatchObject({
      className: expect.stringContaining('swiper'),
      minWidth: '300px',
      columns: '3',
    });
  });

  function getCells() {
    const cells = screen.getByText('the shoes').closest<HTMLElement>('.cells');
    return {
      className: cells?.className,
      minWidth: cells?.style.getPropertyValue('--min-width'),
      columns: cells?.style.getPropertyValue('--columns'),
    };
  }
});
