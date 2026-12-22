import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { BulkActions } from '@marketplace/core/tables/ui';
import {
  Payment,
  PaymentStatus,
  canPaymentBecome,
} from '@marketplace/entities/payment/model';

const STEPS: readonly {
  readonly value: PaymentStatus;
  readonly label: string;
}[] = [
  { value: 'refunded', label: 'Pay it back' },
  { value: 'disputed', label: 'Dispute it' },
];

/**
 * Offers only the steps at least one of the chosen ones can take, with how
 * many that are.
 */
@Component({
  selector: 'purchase-escrow-status-page-bulk-actions',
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
export class EscrowStatusPageBulkActions {
  readonly chosen = input.required<readonly Payment[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly moved = output<PaymentStatus>();
  readonly removed = output();
  readonly cleared = output();

  protected readonly steps = computed(() =>
    STEPS.map((step) => ({
      ...step,
      count: this.chosen().filter(
        (one) => one.status !== step.value && canPaymentBecome(one, step.value),
      ).length,
    })).filter(({ count }) => count > 0),
  );
}
