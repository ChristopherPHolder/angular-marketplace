import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { NextStep, NextSteps } from '@marketplace/core/processes/ui';
import { PaymentStatus } from '@marketplace/entities/payment/model';

const STEPS: readonly NextStep<PaymentStatus>[] = [
  { value: 'refunded', label: 'Pay it back', isFinal: true },
  { value: 'disputed', label: 'Dispute it' },
];

/**
 * The buttons for what can be done next with payments. What people may regret
 * asks twice.
 */
@Component({
  selector: 'purchase-escrow-next-steps',
  imports: [NextSteps],
  template: `<core-next-steps
    [steps]="steps()"
    [busy]="busy()"
    (chosen)="chosen.emit($event)"
  />`,
})
export class EscrowNextSteps {
  /** What the store says is possible now. */
  readonly statuses = input.required<readonly PaymentStatus[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<PaymentStatus>();

  protected readonly steps = computed(() =>
    STEPS.filter(({ value }) => this.statuses().includes(value)),
  );
}
