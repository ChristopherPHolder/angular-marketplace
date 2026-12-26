import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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

  it('leads to what it is about, where the market has such a page', async () => {
    const { notifications, read } = mountOutlet();
    const [topic, text] = ['offer.countered', 'You got a counter-offer'];
    notifications.push({
      topic,
      text,
      detail: 'Comet',
      link: 'purchase/offers/offer/demo:1',
    });
    notifications.push({ topic, text, link: 'fleet/vehicles/demo:1' });

    await expect.poll(read).toContain('You got a counter-offer Comet');
    const links = screen.getAllByRole('link', { name: 'Have a look' });
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/wheels/purchase/offers/offer/demo:1',
    ]);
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

  it('says the same only once across the page, and closes all of it', async () => {
    const { notifications, user, read } = mountOutlet();
    const [topic, text] = ['market.announcement', 'Closed on {day}'];
    for (const day of ['Monday', 'Friday', 'Friday']) {
      notifications.push({ topic, text, values: { day } });
    }

    await expect.poll(read).toContain('Closed on Friday');
    expect(screen.getAllByText(/Closed on/)).toHaveLength(2);
    await user.click(screen.getAllByRole('button', { name: 'Close' })[1]);

    await expect.poll(read).not.toContain('Friday');
    expect(read()).toContain('Closed on Monday');
  });

  it('shows bad news the way the market wants it, unless it has a rule', async () => {
    const { notifications, read } = mountOutlet({
      'showing-feedback': 'dialog',
    });

    notifications.push({ topic: 'bag', text: 'Sold out', tone: 'danger' });
    notifications.push({ topic: 'bag', text: 'Added', tone: 'success' });
    notifications.push({
      topic: 'market.announcement',
      text: 'Closed today',
      tone: 'danger',
    });

    await expect
      .poll(() =>
        screen.queryByRole('dialog', { name: 'Sold out', hidden: true }),
      )
      .not.toBeNull();
    expect(read()).toMatch(/Closed today.*Added/);
    expect(read()).not.toContain('Sold out');
  });

  function mountOutlet(interactions: Readonly<Record<string, string>> = {}) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const chosen = vi.fn();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        market: 'wheels',
        modules: ['purchase/offers'],
        interactions,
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
