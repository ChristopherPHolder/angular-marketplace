import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  NOTIFICATION_STATUSES,
  Notification,
  notificationOption,
} from '@marketplace/entities/notification/model';

/** Where it stands, in a word and a color: new, read, archived. */
@Component({
  selector: 'entity-notification-label',
  imports: [Badge, TextPipe],
  templateUrl: './notification-label.html',
  styleUrl: './notification-label.scss',
})
export class NotificationLabel {
  readonly notification = input.required<Notification>();

  protected readonly status = computed(() =>
    notificationOption(NOTIFICATION_STATUSES, this.notification().status),
  );
}
