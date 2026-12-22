import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Tabs } from './tabs';

describe(Tabs, () => {
  it('places every slot once', async () => {
    mountTemplate(Tabs, 'details');

    await expect
      .poll(readPlaced)
      .toEqual(['media', 'summary', 'actions', 'main', 'side', 'related']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Tabs, 'details', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('opens the chosen tab first and moves on with the arrow keys', async () => {
    mountTemplate(Tabs, 'details', { options: { first: 'side' } });
    const tab = await screen.findByRole('tab', { name: 'Good to know' });
    await expect.poll(() => tab.getAttribute('aria-selected')).toBe('true');

    await userEvent.click(tab);
    await userEvent.keyboard('{ArrowRight}');

    const similar = screen.getByRole('tab', { name: 'Similar' });
    await expect.poll(() => similar.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(similar);
    expect(screen.getByRole('tabpanel').textContent).toBe('the related');
  });

  it('has no tab for what a phone does not have', async () => {
    mountTemplate(Tabs, 'details', {
      only: { main: 'desktop' },
      screen: 'phone',
    });

    await screen.findByRole('tab', { name: 'Good to know', selected: true });

    expect(screen.queryByRole('tab', { name: 'Details' })).toBeNull();
    expect(readVisible()).not.toContain('main');
  });
});
