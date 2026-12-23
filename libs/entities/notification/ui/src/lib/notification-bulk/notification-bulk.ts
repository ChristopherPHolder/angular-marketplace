import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_STATUSES,
  Notification,
  nextNotificationStatuses,
} from '@marketplace/entities/notification/model';

import { NotificationLabel } from '../notification-label/notification-label';
import { NotificationTitlePipe } from '../notification-title-pipe';

/** Tick several notifications to take them out as a table or move them on together. */
@Component({
  selector: 'entity-notification-bulk',
  imports: [NotificationLabel, NotificationTitlePipe, NumberPipe, TextPipe],
  templateUrl: './notification-bulk.html',
  styleUrl: './notification-bulk.scss',
})
export class NotificationBulk {
  readonly notifications = input.required<readonly Notification[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Notification['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.notifications().filter(({ id }) =>
      this.chosen().has(id),
    );
    return NOTIFICATION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextNotificationStatuses(one).includes(value)),
    );
  });

  protected move(status: Notification['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.notifications().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'tone',
      'channel',
      'readAt',
      'sentAt',
      'title',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.notifications()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
