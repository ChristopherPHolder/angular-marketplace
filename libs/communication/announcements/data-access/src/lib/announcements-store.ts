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

/** News for everyone. */
@Service()
export class AnnouncementsStore extends KindStore<
  Notification,
  NotificationDraft
> {
  protected readonly domain = 'communication/announcements';
  protected readonly loader = inject(NotificationLoader);
  protected readonly repository = inject(NotificationRepository);
  protected override readonly moves = ['read'] as const;
  protected override readonly hears = ['market.announcement'];
}
