import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { OnePage } from './one-page';

describe(OnePage, () => {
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
