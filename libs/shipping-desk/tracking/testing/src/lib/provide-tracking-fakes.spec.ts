import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { NotificationRepository } from '@marketplace/entities/notification/data-access';
import {
  NotificationRepositoryFake,
  notificationMother,
} from '@marketplace/entities/notification/testing';
import { TrackingStore } from '@marketplace/shipping-desk/tracking/data-access';
import { provideTrackingFakes } from './provide-tracking-fakes';

describe(provideTrackingFakes, () => {
  it('starts with a few notifications', async () => {
    TestBed.configureTestingModule({
      providers: [provideTrackingFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TrackingStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTrackingFakes({
          notifications: [notificationMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(NotificationRepositoryFake).getNotifications(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTrackingFakes()] });
    TestBed.inject(NotificationRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(NotificationRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
