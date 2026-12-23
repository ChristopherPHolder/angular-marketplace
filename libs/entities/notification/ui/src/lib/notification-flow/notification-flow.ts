import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_STATUSES,
  Notification,
  nextNotificationStatuses,
} from '@marketplace/entities/notification/model';

/** Every status one notification can have, where it is now and what may come next. */
@Component({
  selector: 'entity-notification-flow',
  imports: [TextPipe],
  templateUrl: './notification-flow.html',
  styleUrl: './notification-flow.scss',
})
export class NotificationFlow {
  readonly notification = input.required<Notification>();

  protected readonly looking = linkedSignal(() => this.notification().status);
  protected readonly steps = computed(() => {
    const next = nextNotificationStatuses(this.notification());
    return NOTIFICATION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.notification().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextNotificationStatuses({
      ...this.notification(),
      status: this.looking(),
    });
    return NOTIFICATION_STATUSES.filter(({ value }) => next.includes(value));
  });
}
