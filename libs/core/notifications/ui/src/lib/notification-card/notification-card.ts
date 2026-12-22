import {
  Component,
  afterRenderEffect,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  NewNotification,
  Notification,
} from '@marketplace/core/notifications/util';

export type NotificationAction = NonNullable<NewNotification['action']>;

@Component({
  selector: 'core-notification-card',
  imports: [TextPipe],
  templateUrl: './notification-card.html',
  styleUrl: './notification-card.scss',
  host: {
    '[attr.data-tone]': 'notification().tone',
    '(mouseenter)': 'isPointedAt.set(true)',
    '(mouseleave)': 'isPointedAt.set(false)',
    '(focusin)': 'hasFocus.set(true)',
    '(focusout)': 'hasFocus.set(false)',
    '(keydown.escape)': 'closed.emit()',
  },
})
export class NotificationCard {
  readonly notification = input.required<Notification>();
  /** In milliseconds. Without it, it stays until somebody closes it. */
  readonly closesAfter = input<number>();
  readonly action = output<NotificationAction>();
  readonly closed = output<void>();

  protected readonly isPointedAt = signal(false);
  protected readonly hasFocus = signal(false);
  private readonly isPaused = computed(
    () => this.isPointedAt() || this.hasFocus(),
  );
  private timeShown = 0;

  constructor() {
    // Waits while somebody is reading or about to press the button.
    afterRenderEffect((onCleanup) => {
      const closesAfter = this.closesAfter();
      if (closesAfter === undefined || this.isPaused()) return;
      const since = Date.now();
      const timer = setTimeout(
        () => this.closed.emit(),
        closesAfter - this.timeShown,
      );
      onCleanup(() => {
        clearTimeout(timer);
        this.timeShown += Date.now() - since;
      });
    });
  }

  protected choose(action: NotificationAction): void {
    this.action.emit(action);
    this.closed.emit();
  }
}
