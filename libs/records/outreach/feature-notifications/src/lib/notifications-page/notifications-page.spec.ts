import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { notificationTitle } from '@marketplace/entities/notification/model';
import {
  notificationMother,
  provideNotificationRepositoryFake,
  NotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { NotificationsPage } from './notifications-page';

describe(NotificationsPage, () => {
  it('shows what there is', async () => {
    const one = notificationMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideNotificationRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(NotificationRepositoryFake).setNotifications([one]);
    TestBed.createComponent(NotificationsPage);

    expect(
      (await screen.findAllByText(notificationTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
