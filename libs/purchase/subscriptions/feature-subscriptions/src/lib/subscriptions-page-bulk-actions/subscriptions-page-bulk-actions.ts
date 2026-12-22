import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { BulkActions } from '@marketplace/core/tables/ui';
import {
  Order,
  OrderStatus,
  canOrderBecome,
} from '@marketplace/entities/order/model';

const STEPS: readonly {
  readonly value: OrderStatus;
  readonly label: string;
}[] = [{ value: 'cancelled', label: 'Cancel' }];

/**
 * Offers only the steps at least one of the chosen ones can take, with how
 * many that are.
 */
@Component({
  selector: 'purchase-subscriptions-page-bulk-actions',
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
export class SubscriptionsPageBulkActions {
  readonly chosen = input.required<readonly Order[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly moved = output<OrderStatus>();
  readonly removed = output();
  readonly cleared = output();

  protected readonly steps = computed(() =>
    STEPS.map((step) => ({
      ...step,
      count: this.chosen().filter(
        (one) => one.status !== step.value && canOrderBecome(one, step.value),
      ).length,
    })).filter(({ count }) => count > 0),
  );
}
