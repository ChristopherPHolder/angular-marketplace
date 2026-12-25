import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Table } from './table';

describe(Table, () => {
  it('folds the details', async () => {
    mountTemplate(Table, 'workspace');
    const details = await screen.findByRole<HTMLDetailsElement>('group');
    await expect.poll(() => details.open).toBe(true);

    await userEvent.click(screen.getByText('Details'));

    expect(details.open).toBe(false);
  });
});
