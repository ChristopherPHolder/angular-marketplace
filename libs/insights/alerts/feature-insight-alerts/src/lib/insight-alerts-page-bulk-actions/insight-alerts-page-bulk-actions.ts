import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { BulkActions } from '@marketplace/core/tables/ui';
import {
  Notification,
  NotificationStatus,
  canNotificationBecome,
} from '@marketplace/entities/notification/model';

const STEPS: readonly {
  readonly value: NotificationStatus;
  readonly label: string;
}[] = [
  { value: 'read', label: 'Mark as read' },
  { value: 'archived', label: 'Archive' },
];

/**
 * Offers only the steps at least one of the chosen ones can take, with how
 * many that are.
 */
@Component({
  selector: 'insights-insight-alerts-page-bulk-actions',
  imports: [BulkActions],
  template: `<core-bulk-actions
    [count]="chosen().length"
    [steps]="steps()"
    [busy]="busy()"
    (moved)="moved.emit($event)"
    (removed)="removed.emit()"
    (cleared)="cleared.emit()"
  />`,
  styles: `
    :host {
      display: contents;
    }
  `,
})
export class InsightAlertsPageBulkActions {
  readonly chosen = input.required<readonly Notification[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly moved = output<NotificationStatus>();
  readonly removed = output();
  readonly cleared = output();

  protected readonly steps = computed(() =>
    STEPS.map((step) => ({
      ...step,
      count: this.chosen().filter(
        (one) =>
          one.status !== step.value && canNotificationBecome(one, step.value),
      ).length,
    })).filter(({ count }) => count > 0),
  );
}
