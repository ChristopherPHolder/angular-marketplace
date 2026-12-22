import { Component, input } from '@angular/core';

import { Notification } from '@marketplace/entities/notification/model';

/** What people look for in a notification. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-notification-highlight',

  templateUrl: './notification-highlight.html',
  styleUrl: './notification-highlight.scss',
})
export class NotificationHighlight {
  readonly notification = input.required<Notification>();
}
