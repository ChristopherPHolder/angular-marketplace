import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  Notification,
  NotificationDraft,
} from '@marketplace/entities/notification/model';
import {
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';

/** Which event tells whom. */
@Service()
export class NotificationRulesStore extends KindStore<
  Notification,
  NotificationDraft
> {
  protected readonly domain = 'studio/notification-rules';
  protected readonly loader = inject(NotificationLoader);
  protected readonly repository = inject(NotificationRepository);
}
