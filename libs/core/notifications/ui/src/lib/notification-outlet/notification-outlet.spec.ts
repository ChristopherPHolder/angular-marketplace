import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NotificationOutlet } from './notification-outlet';

describe(NotificationOutlet, () => {
  it('announces a notification and closes it when asked', async () => {
    const { notifications, user, read } = mountOutlet();

    notifications.push({
      topic: 'bag.item-added',
      text: '{listing} is in your bag',
      values: { listing: 'Comet' },
    });

    await expect.poll(read).toContain('Comet is in your bag');
    await user.click(screen.getByRole('button', { name: 'Close' }));
    await expect.poll(read).toBe('');
  });

  it('passes on what somebody wants to do, and closes', async () => {
    const { notifications, user, read, chosen } = mountOutlet();
    const action = { label: 'Pay now', name: 'checkout.start', params: {} };
    notifications.push({ topic: 'offer.accepted', text: 'Accepted', action });

    await expect.poll(read).toContain('Accepted');
    await user.click(screen.getByRole('button', { name: 'Pay now' }));

    expect(chosen).toHaveBeenCalledExactlyOnceWith(action);
    await expect.poll(read).toBe('');
  });

  it('closes a toast after a while, but not under the pointer', async () => {
    const { notifications, user, read } = mountOutlet();
    notifications.push({ topic: 'bag.item-added', text: 'Added' });
    await expect.poll(read).toContain('Added');

    await user.hover(screen.getByText('Added'));
    await vi.advanceTimersByTimeAsync(20_000);
    expect(read()).toContain('Added');

    await user.unhover(screen.getByText('Added'));
    await vi.advanceTimersByTimeAsync(7000);
    expect(read()).toBe('');
  });

  it('keeps banners and bad news', async () => {
    const { notifications, read } = mountOutlet();
    notifications.push({ topic: 'market.announcement', text: 'Closed today' });
    notifications.push({ topic: 'bag', text: 'Sold out', tone: 'danger' });
    notifications.push({ topic: 'bag', text: 'Added' });
    await vi.advanceTimersByTimeAsync(20_000);

    expect(read()).toMatch(/Closed today.*Sold out/);
    expect(read()).not.toContain('Added');
  });

  function mountOutlet() {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const chosen = vi.fn();
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        notifications: [{ topic: 'market.announcement', show: 'banner' }],
      }),
    );
    TestBed.createComponent(NotificationOutlet, {
      bindings: [outputBinding('action', chosen)],
    });
    return {
      chosen,
      notifications: TestBed.inject(Notifications),
      user: userEvent.setup({ advanceTimers: vi.advanceTimersByTimeAsync }),
      read: () =>
        [
          screen.getByRole('status'),
          screen.getByRole('region', { name: 'Messages' }),
        ]
          .map((region) => region.textContent)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim(),
    };
  }
});
