import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  InboxSeed,
  provideInboxFakes,
} from '@marketplace/communication/inbox/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import { LatestNotificationsWidget } from '../latest-notifications-widget/latest-notifications-widget';

describe(LatestNotificationsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLatestNotifications({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(notificationMother.list(4).map((one) => one.title)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLatestNotifications({ label: 'In a tab' });

    await screen.findAllByText(notificationMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Latest news for you' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLatestNotifications({
      seed: { notifications: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There is nothing new');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLatestNotifications({ seed: { notifications: [] } });

    const words = await screen.findByText('There is nothing new');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLatestNotifications({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLatestNotifications();

    expect(
      (await screen.findAllByText(notificationMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountLatestNotifications({
    seed = {
      notifications: notificationMother.list(4, {
        sentAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: InboxSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInboxFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(NotificationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LatestNotificationsWidget);
    return repository;
  }
});
