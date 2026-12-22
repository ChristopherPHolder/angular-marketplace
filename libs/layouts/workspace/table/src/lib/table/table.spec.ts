import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Table } from './table';

describe(Table, () => {
  it('places every slot once', async () => {
    mountTemplate(Table, 'workspace');

    await expect
      .poll(readPlaced)
      .toEqual(['navigation', 'toolbar', 'main', 'detail']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Table, 'workspace', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('folds the details', async () => {
    mountTemplate(Table, 'workspace');
    const details = await screen.findByRole<HTMLDetailsElement>('group');
    await expect.poll(() => details.open).toBe(true);

    await userEvent.click(screen.getByText('Details'));

    expect(details.open).toBe(false);
  });
});
