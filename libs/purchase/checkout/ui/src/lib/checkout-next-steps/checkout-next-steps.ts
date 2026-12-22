import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { NextStep, NextSteps } from '@marketplace/core/processes/ui';
import { OrderStatus } from '@marketplace/entities/order/model';

const STEPS: readonly NextStep<OrderStatus>[] = [
  { value: 'paid', label: 'Mark as paid' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/**
 * The buttons for what can be done next with orders. What people may regret
 * asks twice.
 */
@Component({
  selector: 'purchase-checkout-next-steps',
  imports: [NextSteps],
  template: `<core-next-steps
    [steps]="steps()"
    [busy]="busy()"
    (chosen)="chosen.emit($event)"
  />`,
})
export class CheckoutNextSteps {
  /** What the store says is possible now. */
  readonly statuses = input.required<readonly OrderStatus[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<OrderStatus>();

  protected readonly steps = computed(() =>
    STEPS.filter(({ value }) => this.statuses().includes(value)),
  );
}
