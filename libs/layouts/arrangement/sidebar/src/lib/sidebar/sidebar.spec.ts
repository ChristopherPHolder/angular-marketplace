import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Sidebar } from './sidebar';

describe(Sidebar, () => {
  it('folds each widget of the sidebar under its name', async () => {
    mountArrangement(Sidebar, ['listing', 'price', 'seller']);
    await expect.poll(getOpenLabels).toEqual([]);

    await userEvent.click(screen.getByText('seller'));

    await expect.poll(getOpenLabels).toEqual(['seller']);
  });

  it('starts unfolded when the market says so', async () => {
    mountArrangement(Sidebar, ['listing', 'price', 'seller'], {
      options: { openOnPhone: true },
    });

    await expect.poll(getOpenLabels).toEqual(['price', 'seller']);
  });

  it('has the main part first in the page, whatever its side', async () => {
    mountArrangement(Sidebar, ['listing', 'price', 'seller'], {
      options: { side: 'start' },
    });

    await expect.poll(readVisible).toEqual(['listing', 'price', 'seller']);
  });

  it('keeps as many in the main part as the market says', async () => {
    mountArrangement(Sidebar, ['guide', 'comments', 'seller'], {
      options: { main: 2 },
    });

    await expect.poll(readVisible).toEqual(['guide', 'comments', 'seller']);
    expect(
      screen.getAllByRole('group').map(({ textContent }) => textContent),
    ).toEqual([expect.stringContaining('seller')]);
  });

  function getOpenLabels() {
    return screen
      .getAllByText(/^(price|seller)$/)
      .filter((summary) => summary.closest('details')?.open)
      .map((summary) => summary.textContent);
  }
});
