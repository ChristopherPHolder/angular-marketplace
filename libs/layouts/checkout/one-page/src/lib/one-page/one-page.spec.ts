import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { OnePage } from './one-page';

describe(OnePage, () => {
  it('places every slot once', async () => {
    mountTemplate(OnePage, 'checkout');

    await expect
      .poll(readPlaced)
      .toEqual(['summary', 'progress', 'main', 'trust']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(OnePage, 'checkout', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('names the button that shows the order on a phone', async () => {
    mountTemplate(OnePage, 'checkout');
    const order = await screen.findByRole('complementary', {
      name: 'Your order',
    });

    const button = screen.getByRole('button', { name: 'Your order' });

    await expect.poll(() => order.id).toBeTruthy();
    expect(button.getAttribute('popovertarget')).toBe(order.id);
  });
});
