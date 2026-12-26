import { Component, computed, inject, output } from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  NewNotification,
  Notification,
  Notifications,
} from '@marketplace/core/notifications/util';
import { Banner } from '@marketplace/design-system/banner';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Toast, ToastRegion } from '@marketplace/design-system/toast';
import {
  placeOf,
  readingTime,
  showingFeedback,
} from '@marketplace/interactions/showing-feedback';

export type NotificationAction = NonNullable<NewNotification['action']>;

/** More at once is a pile nobody reads. The others wait for their turn. */
const TOASTS_AT_ONCE = 3;

/**
 * Shows messages where the market wants them: its rule for the topic, or else how
 * it shows feedback everywhere. Goes once, near the top of the app:
 * `<core-notification-outlet (action)="actions.run($event)" />`
 */
@Component({
  selector: 'core-notification-outlet',
  imports: [Banner, Button, Dialog, MarketLink, TextPipe, Toast, ToastRegion],
  templateUrl: './notification-outlet.html',
  styleUrl: './notification-outlet.scss',
})
export class NotificationOutlet {
  private readonly interactions = inject(Interactions);
  private readonly notifications = inject(Notifications);
  private readonly modules = inject(Modules);

  /** Somebody pressed the button of a notification. */
  readonly action = output<NotificationAction>();

  /** Several can say the same, such as each time somebody bids more. The last one is enough. */
  protected readonly banners = computed(() =>
    this.openAt('banner').filter(
      (one, at, all) => !all.slice(at + 1).some((later) => isSame(one, later)),
    ),
  );
  protected readonly toasts = computed(() =>
    this.openAt('toast').slice(0, TOASTS_AT_ONCE),
  );
  /** One after the other. */
  protected readonly dialogs = computed(() =>
    this.openAt('dialog').slice(0, 1),
  );
  protected readonly readingTime = readingTime;

  /** A strip across the page doesn't have to celebrate. */
  protected readonly bannerTones = {
    neutral: 'neutral',
    success: 'primary',
    warning: 'warning',
    danger: 'danger',
  } as const;

  /** Nowhere, when this market doesn't have such a page. */
  protected linkOf({ link }: Notification): string | undefined {
    return link && this.modules.hasPage(link) ? link : undefined;
  }

  protected choose(one: Notification, action: NotificationAction): void {
    this.action.emit(action);
    this.close(one);
  }

  protected close(closed: Notification): void {
    const hidden = this.openAt('banner').filter((one) => isSame(one, closed));
    for (const { id } of [closed, ...hidden]) this.notifications.dismiss(id);
  }

  private openAt(place: string): readonly Notification[] {
    const choice = this.interactions.choice(showingFeedback);
    return this.notifications
      .open()
      .filter(
        (one) => (one.hasRule ? one.show : placeOf(one, choice)) === place,
      );
  }
}

const isSame = (one: Notification, other: Notification): boolean =>
  one.topic === other.topic &&
  one.text === other.text &&
  one.detail === other.detail &&
  JSON.stringify(one.values) === JSON.stringify(other.values);
