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
import { AudienceRulesStore } from '@marketplace/studio/audience-rules/data-access';

/** Messages to many. */
@Service()
export class BroadcastsStore extends KindStore<
  Notification,
  NotificationDraft
> {
  protected readonly domain = 'studio/broadcasts';
  protected readonly loader = inject(NotificationLoader);
  protected readonly repository = inject(NotificationRepository);
  protected override readonly moves = ['archived'] as const;
  protected override readonly leavesTracesIn = [inject(AudienceRulesStore)];
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'market.announcement',
      text: '{what}',
      value: 'title',
    },
  ] as const;
}
