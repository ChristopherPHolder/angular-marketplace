import { screen, within } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Steps } from './steps';

describe(Steps, () => {
  it('has the order in the page once, for every screen', async () => {
    mountTemplate(Steps, 'checkout', { options: { progress: 'top' } });

    const order = await screen.findByRole('complementary', {
      name: 'Your order',
    });

    expect(within(order).getByText('the summary')).toBeTruthy();
    await expect.poll(() => order.id).toBeTruthy();
    expect(
      screen
        .getByRole('button', { name: 'Show my order' })
        .getAttribute('popovertarget'),
    ).toBe(order.id);
  });
});
