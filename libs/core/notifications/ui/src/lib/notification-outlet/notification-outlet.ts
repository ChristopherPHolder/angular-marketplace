import { Component, computed, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  NewNotification,
  Notification,
  Notifications,
} from '@marketplace/core/notifications/util';
import { Banner } from '@marketplace/design-system/banner';
import { Toast, ToastRegion } from '@marketplace/design-system/toast';

export type NotificationAction = NonNullable<NewNotification['action']>;

/** More at once is a pile nobody reads. The others wait for their turn. */
const TOASTS_AT_ONCE = 3;

/**
 * Shows toasts and banners. Goes once, near the top of the app:
 * `<core-notification-outlet (action)="actions.run($event)" />`
 */
@Component({
  selector: 'core-notification-outlet',
  imports: [Banner, TextPipe, Toast, ToastRegion],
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

  /** A strip across the page doesn't have to celebrate. */
  protected readonly bannerTones = {
    neutral: 'neutral',
    success: 'primary',
    warning: 'warning',
    danger: 'danger',
  } as const;

  protected choose(one: Notification, action: NotificationAction): void {
    this.action.emit(action);
    this.close(one);
  }

  protected close({ id }: Notification): void {
    this.notifications.dismiss(id);
  }
}
