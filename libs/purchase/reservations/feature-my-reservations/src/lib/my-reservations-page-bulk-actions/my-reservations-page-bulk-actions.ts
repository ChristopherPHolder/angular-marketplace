import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { BulkActions } from '@marketplace/core/tables/ui';
import {
  Booking,
  BookingStatus,
  canBookingBecome,
} from '@marketplace/entities/booking/model';

const STEPS: readonly {
  readonly value: BookingStatus;
  readonly label: string;
}[] = [
  { value: 'cancelled', label: 'Cancel' },
  { value: 'confirmed', label: 'Confirm' },
];

/**
 * Offers only the steps at least one of the chosen ones can take, with how
 * many that are.
 */
@Component({
  selector: 'purchase-my-reservations-page-bulk-actions',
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
export class MyReservationsPageBulkActions {
  readonly chosen = input.required<readonly Booking[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly moved = output<BookingStatus>();
  readonly removed = output();
  readonly cleared = output();

  protected readonly steps = computed(() =>
    STEPS.map((step) => ({
      ...step,
      count: this.chosen().filter(
        (one) => one.status !== step.value && canBookingBecome(one, step.value),
      ).length,
    })).filter(({ count }) => count > 0),
  );
}
