import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import {
  NotificationPreferencesFake,
  provideNotificationPreferencesFake,
} from '@marketplace/core/notifications/testing';
import { DeliveryPreferences } from '@marketplace/core/notifications/util';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { NotificationSettingsPage } from './notification-settings-page';

describe(NotificationSettingsPage, () => {
  it('stops emails about one topic, and leaves the others', async () => {
    const { preferences } = openPage();

    await userEvent.click(await findWay('Offers and bids', 'Email'));

    const { channels } = preferences.current();
    expect(channels.offers).toEqual(['screen', 'push']);
    expect(channels.orders).toContain('email');
  });

  it('starts with little for those who want little', async () => {
    const { preferences } = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Only the inbox' }),
    );

    expect(preferences.current().channels.orders).toEqual([]);
    expect(await findWay('Orders and bookings', 'Email')).toHaveProperty(
      'checked',
      false,
    );
  });

  it('doesn’t let anybody miss that their account is in danger', async () => {
    openPage();

    const email = await findWay('Safety of your account', 'Email');

    expect(email).toHaveProperty('checked', true);
    expect(email.matches(':disabled')).toBe(true);
  });

  it('shows what quiet hours do', async () => {
    openPage();
    expect(await findAnswer('Push message')).toContain('right away');

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Quiet hours' }),
    );

    await expect
      .poll(() => findAnswer('Push message'))
      .toMatch(/7:00.*when your quiet hours are over/);
  });

  it('takes a break that ends by itself, or right now', async () => {
    const { preferences } = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'For a week' }),
    );
    const until = Date.parse(preferences.current().pausedUntil ?? '');
    expect(Math.round((until - Date.now()) / 86_400_000)).toBe(7);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Go on now' }),
    );
    expect(preferences.current().pausedUntil).toBeUndefined();
  });

  it('says when a choice couldn’t be kept', async () => {
    const { preferences } = openPage();
    const email = await findWay('Offers and bids', 'Email');
    preferences.failNext();

    await userEvent.click(email);

    expect(await screen.findByText(/everything is as before/)).toBeTruthy();
    await expect.poll(() => (email as HTMLInputElement).checked).toBe(true);
  });

  it('can be tried again when nothing came', async () => {
    const { preferences } = openPage();
    preferences.setStatus('failed');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Try again' }),
    );

    expect(await findWay('Your shop', 'Email')).toBeTruthy();
  });

  function openPage(wishes?: Partial<DeliveryPreferences>) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideMarket(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideNotificationPreferencesFake(wishes),
      ],
    });
    TestBed.createComponent(NotificationSettingsPage);
    return { preferences: TestBed.inject(NotificationPreferencesFake) };
  }

  const findWay = async (topic: string, way: string) =>
    within(await screen.findByRole('group', { name: topic })).getByRole(
      'checkbox',
      { name: way },
    );

  /** What the preview says about one way. */
  async function findAnswer(way: string) {
    const items = await screen.findAllByRole('listitem');
    return items.find((item) => item.textContent?.includes(way))?.textContent;
  }
});
