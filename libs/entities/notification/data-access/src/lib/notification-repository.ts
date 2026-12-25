import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Notification,
  NotificationDraft,
  NOTIFICATION_KIND,
} from '@marketplace/entities/notification/model';

/** The notifications of the current market, from our own backend. */
@Service()
export class NotificationRepository extends KindRepository<
  Notification,
  NotificationDraft
> {
  readonly kind = NOTIFICATION_KIND;
}
