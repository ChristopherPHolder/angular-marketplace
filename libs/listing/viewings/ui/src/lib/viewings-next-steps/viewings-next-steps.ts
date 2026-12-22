import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { NextStep, NextSteps } from '@marketplace/core/processes/ui';
import { BookingStatus } from '@marketplace/entities/booking/model';

const STEPS: readonly NextStep<BookingStatus>[] = [
  { value: 'confirmed', label: 'Confirm' },
  { value: 'declined', label: 'Decline', isFinal: true },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/**
 * The buttons for what can be done next with bookings. What people may regret
 * asks twice.
 */
@Component({
  selector: 'listing-viewings-next-steps',
  imports: [NextSteps],
  template: `<core-next-steps
    [steps]="steps()"
    [busy]="busy()"
    (chosen)="chosen.emit($event)"
  />`,
})
export class ViewingsNextSteps {
  /** What the store says is possible now. */
  readonly statuses = input.required<readonly BookingStatus[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<BookingStatus>();

  protected readonly steps = computed(() =>
    STEPS.filter(({ value }) => this.statuses().includes(value)),
  );
}
