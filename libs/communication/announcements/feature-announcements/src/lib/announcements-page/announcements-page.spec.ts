import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AnnouncementsSeed,
  provideAnnouncementsFakes,
} from '@marketplace/communication/announcements/testing';
import { notificationTitle } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import { AnnouncementsPage } from '../announcements-page/announcements-page';

describe(AnnouncementsPage, () => {
  it('shows what there is', async () => {
    const notifications = notificationMother.list(3, { channel: 'inbox' });
    await openPage({ notifications });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Announcements' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(notificationTitle(notifications[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      notifications: [
        notificationMother.build({
          id: 'demo:1',
          title: 'Lantern',
          channel: 'inbox',
        }),
        notificationMother.build({
          id: 'demo:2',
          title: 'Compass',
          channel: 'inbox',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { notifications: notificationMother.list(2, { channel: 'inbox' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const notifications = notificationMother.list(1, { channel: 'inbox' });
    await openPage({ notifications }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(NotificationRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(notificationTitle(notifications[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      notifications: notificationMother.list(2, {
        channel: 'inbox',
        status: 'unread',
      }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as read (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(NotificationRepositoryFake)
          .getNotifications()
          .map(({ status }) => status),
      )
      .toEqual(['read', 'read']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = notificationMother.list(2, { channel: 'inbox' });
    await openPage(
      {
        notifications: [
          { ...first, status: 'unread' },
          { ...second, status: 'read' },
        ],
      },
      '?status=read',
    );

    expect(
      (await screen.findAllByText(notificationTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(notificationTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: AnnouncementsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideAnnouncementsFakes(seed),
        provideRouter(
          [{ path: 'page', component: AnnouncementsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(NotificationRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
