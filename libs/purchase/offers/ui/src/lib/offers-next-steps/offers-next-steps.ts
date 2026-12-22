import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { NextStep, NextSteps } from '@marketplace/core/processes/ui';
import { OfferStatus } from '@marketplace/entities/offer/model';

const STEPS: readonly NextStep<OfferStatus>[] = [
  { value: 'countered', label: 'Ask for more' },
  { value: 'accepted', label: 'Accept' },
  { value: 'declined', label: 'Decline', isFinal: true },
  { value: 'withdrawn', label: 'Withdraw', isFinal: true },
];

/**
 * The buttons for what can be done next with offers. What people may regret
 * asks twice.
 */
@Component({
  selector: 'purchase-offers-next-steps',
  imports: [NextSteps],
  template: `<core-next-steps
    [steps]="steps()"
    [busy]="busy()"
    (chosen)="chosen.emit($event)"
  />`,
})
export class OffersNextSteps {
  /** What the store says is possible now. */
  readonly statuses = input.required<readonly OfferStatus[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<OfferStatus>();

  protected readonly steps = computed(() =>
    STEPS.filter(({ value }) => this.statuses().includes(value)),
  );
}
