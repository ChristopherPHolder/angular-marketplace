import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Stack } from './stack';

describe(Stack, () => {
  it('unfolds a long stack when asked to', async () => {
    mountArrangement(Stack, ['photos', 'price', 'seller'], {
      options: { foldAfter: 1 },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show 2 more' }),
    );

    await expect.poll(() => screen.queryByRole('button')).toBeNull();
    expect(getFolded()).toEqual([]);
  });

  it('marks only what comes after the fold', async () => {
    mountArrangement(Stack, ['photos', 'price', 'seller'], {
      options: { foldAfter: 2 },
    });

    await expect.poll(getFolded).toEqual(['the seller']);
  });

  it('never folds unless the market asks for it, or when nothing is left', async () => {
    mountArrangement(Stack, ['photos', 'price'], { options: { foldAfter: 2 } });

    await expect.poll(readVisible).toEqual(['photos', 'price']);
    expect(screen.queryByRole('button')).toBeNull();
  });

  function getFolded() {
    return [...document.querySelectorAll('.folded')].map((item) =>
      item.textContent.trim(),
    );
  }
});
