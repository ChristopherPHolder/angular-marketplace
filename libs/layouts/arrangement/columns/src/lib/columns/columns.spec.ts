import { screen } from '@testing-library/dom';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Columns } from './columns';

describe(Columns, () => {
  it('gives the wider column twice the room', async () => {
    mountArrangement(Columns, ['story', 'picture'], {
      options: { split: 'last' },
    });

    await expect
      .poll(() => getColumns()?.style.getPropertyValue('--tracks'))
      .toBe('minmax(0, 1fr) minmax(0, 2fr)');
  });

  it('keeps the order of the page when the last is shown on top', async () => {
    mountArrangement(Columns, ['story', 'picture'], {
      options: { onPhone: 'last-first' },
    });

    await expect.poll(readVisible).toEqual(['story', 'picture']);
    expect(getColumns()?.classList).toContain('last-first');
  });

  function getColumns() {
    return screen.getByText('the story').closest<HTMLElement>('.columns');
  }
});
