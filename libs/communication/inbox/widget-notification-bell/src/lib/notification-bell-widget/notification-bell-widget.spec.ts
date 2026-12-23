import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  InboxSeed,
  provideInboxFakes,
} from '@marketplace/communication/inbox/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { notificationMother } from '@marketplace/entities/notification/testing';
import { NotificationBellWidget } from '../notification-bell-widget/notification-bell-widget';

describe(NotificationBellWidget, () => {
  it('counts what there is', async () => {
    mountNotificationBell();
    const first = await screen.findByRole('link', { name: /Unread/ });

    await expect.poll(() => first.textContent).toContain('3');
    await expect
      .poll(() => first.getAttribute('href'))
      .toBe('/wheels/communication/inbox');
  });

  it('says how many wait to who can’t see the dot', async () => {
    mountNotificationBell();

    expect(
      await screen.findByRole('link', { name: /3 waiting/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountNotificationBell({
    seed = { notifications: notificationMother.list(3, { status: 'unread' }) },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: InboxSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInboxFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(NotificationBellWidget);
  }
});
