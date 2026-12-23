import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { notificationTitle } from '@marketplace/entities/notification/model';
import {
  notificationMother,
  provideNotificationRepositoryFake,
  NotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { NotificationRecordPage } from './notification-record-page';

describe(NotificationRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = notificationMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideNotificationRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(NotificationRepositoryFake).setNotifications([one]);
    TestBed.createComponent(NotificationRecordPage);

    expect(
      (await screen.findAllByText(notificationTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
