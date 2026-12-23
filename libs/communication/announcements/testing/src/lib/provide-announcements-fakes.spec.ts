import { TestBed } from '@angular/core/testing';
import { AnnouncementsStore } from '@marketplace/communication/announcements/data-access';
import { NotificationRepository } from '@marketplace/entities/notification/data-access';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import { provideAnnouncementsFakes } from './provide-announcements-fakes';

describe(provideAnnouncementsFakes, () => {
  it('starts with a few notifications', async () => {
    TestBed.configureTestingModule({
      providers: [provideAnnouncementsFakes()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AnnouncementsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAnnouncementsFakes({
          notifications: [notificationMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(NotificationRepositoryFake).getNotifications(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideAnnouncementsFakes()],
    });
    TestBed.inject(NotificationRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(NotificationRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
