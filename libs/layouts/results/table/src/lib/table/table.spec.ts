import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Table } from './table';

describe(Table, () => {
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
