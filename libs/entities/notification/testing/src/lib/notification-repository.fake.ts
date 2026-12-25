import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { NotificationRepository } from '@marketplace/entities/notification/data-access';
import {
  Notification,
  NotificationDraft,
  NOTIFICATION_KIND,
} from '@marketplace/entities/notification/model';
import { notificationMother } from './notification.mother';

/** Keeps notifications in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class NotificationRepositoryFake extends KindRepositoryFake<
  Notification,
  NotificationDraft
> {
  readonly kind = NOTIFICATION_KIND;
  protected readonly mother = notificationMother;
}

export function provideNotificationRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    NotificationRepositoryFake,
    {
      provide: NotificationRepository,
      useExisting: NotificationRepositoryFake,
    },
  ]);
}
