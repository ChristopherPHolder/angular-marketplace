import { Component, computed, inject, input, output } from '@angular/core';
import {
  Notification,
  Notifications,
} from '@marketplace/core/notifications/util';
import {
  NotificationAction,
  NotificationCard,
} from '../notification-card/notification-card';

/** More at once is a pile nobody reads. The others wait for their turn. */
const TOASTS_AT_ONCE = 3;

/**
 * Shows toasts and banners. Goes once, near the top of the app:
 * `<core-notification-outlet (action)="actions.run($event)" />`
 */
@Component({
  selector: 'core-notification-outlet',
  imports: [NotificationCard],
  templateUrl: './notification-outlet.html',
  styleUrl: './notification-outlet.scss',
})
export class NotificationOutlet {
  private readonly notifications = inject(Notifications);

  /** In milliseconds. Toasts about something that went wrong stay. */
  readonly toastDuration = input(6000);
  /** Somebody pressed the button of a notification. */
  readonly action = output<NotificationAction>();

  protected readonly banners = computed(() =>
    this.notifications.open().filter(({ show }) => show === 'banner'),
  );
  protected readonly toasts = computed(() =>
    this.notifications
      .open()
      .filter(({ show }) => show === 'toast')
      .slice(0, TOASTS_AT_ONCE),
  );

  protected close({ id }: Notification): void {
    this.notifications.dismiss(id);
  }
}
