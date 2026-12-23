import { TestBed } from '@angular/core/testing';
import { InboxStore } from '@marketplace/communication/inbox/data-access';
import { NotificationRepository } from '@marketplace/entities/notification/data-access';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import { provideInboxFakes } from './provide-inbox-fakes';

describe(provideInboxFakes, () => {
  it('starts with a few notifications', async () => {
    TestBed.configureTestingModule({ providers: [provideInboxFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(InboxStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideInboxFakes({
          notifications: [notificationMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(NotificationRepositoryFake).getNotifications(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideInboxFakes()] });
    TestBed.inject(NotificationRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(NotificationRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
