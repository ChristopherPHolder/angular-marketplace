import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';
import {
  Notification,
  NotificationDraft,
} from '@marketplace/entities/notification/model';

/** What the market has to say. */
@Service()
export class InboxStore extends KindStore<Notification, NotificationDraft> {
  protected readonly domain = 'communication/inbox';
  protected readonly loader = inject(NotificationLoader);
  protected readonly repository = inject(NotificationRepository);
  protected override readonly moves = ['read', 'archived'] as const;
  protected override readonly hears = [
    'auction.outbid',
    'auction.won',
    'auction.lost',
    'auction.ended',
    'question.asked',
    'campaign.budget-spent',
    'insight.triggered',
    'search.new-match',
    'session.new-device',
    'role.changed',
    'support-access.requested',
    'source.failed',
    'recall.started',
    'task.assigned',
    'shift.offered',
    'repair.finished',
    'goodwill.offered',
    'article.published',
    'contest.won',
    'webhook.failed',
    'approval.requested',
    'show.started',
  ];
}
