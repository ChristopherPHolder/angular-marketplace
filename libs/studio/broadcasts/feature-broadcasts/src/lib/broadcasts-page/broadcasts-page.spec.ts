import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { notificationTitle } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import {
  BroadcastsSeed,
  provideBroadcastsFakes,
} from '@marketplace/studio/broadcasts/testing';
import { BroadcastsPage } from '../broadcasts-page/broadcasts-page';

describe(BroadcastsPage, () => {
  it('shows what there is', async () => {
    const notifications = notificationMother.list(3, {});
    await openPage({ notifications });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Broadcasts' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(notificationTitle(notifications[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      notifications: [
        notificationMother.build({ id: 'demo:1', title: 'Lantern' }),
        notificationMother.build({ id: 'demo:2', title: 'Compass' }),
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
      { notifications: notificationMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const notifications = notificationMother.list(1, {});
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
      notifications: notificationMother.list(2, { status: 'unread' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Archive (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(NotificationRepositoryFake)
          .getNotifications()
          .map(({ status }) => status),
      )
      .toEqual(['archived', 'archived']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = notificationMother.list(2);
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

  async function openPage(seed: BroadcastsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBroadcastsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: BroadcastsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(NotificationRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
