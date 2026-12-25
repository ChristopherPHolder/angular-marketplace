import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Notification } from '@marketplace/entities/notification/model';
import { NotificationRepository } from './notification-repository';

/** Loads notifications for a page, and follows what is asked for. */
@Service()
export class NotificationLoader extends KindLoader<Notification> {
  protected readonly repository = inject(NotificationRepository);
}
