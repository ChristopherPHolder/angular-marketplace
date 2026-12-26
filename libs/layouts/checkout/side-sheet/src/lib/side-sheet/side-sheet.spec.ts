import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { SideSheet } from './side-sheet';

describe(SideSheet, () => {
  it('grows to the full height and back', async () => {
    mountTemplate(SideSheet, 'checkout', { options: { tall: true } });
    const grip = await screen.findByRole('button', { name: 'Full height' });
    await expect.poll(() => grip.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(grip);

    await expect.poll(() => grip.getAttribute('aria-expanded')).toBe('false');
  });
});
