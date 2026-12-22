import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Table } from './table';

describe(Table, () => {
  it('places every slot once', async () => {
    mountTemplate(Table, 'results');

    await expect
      .poll(readPlaced)
      .toEqual(['summary', 'filters', 'main', 'map', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Table, 'results', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('puts the filters into a drawer on large screens too', async () => {
    mountTemplate(Table, 'results', { options: { filters: 'drawer' } });

    const filters = await screen.findByRole('region', { name: 'Filters' });

    await expect.poll(() => filters.dataset).toHaveProperty('everywhere');
  });

  it('is a table the keyboard can scroll', async () => {
    mountTemplate(Table, 'results');

    const table = await screen.findByRole('region', { name: 'Results' });

    expect(table.tabIndex).toBe(0);
  });
});
