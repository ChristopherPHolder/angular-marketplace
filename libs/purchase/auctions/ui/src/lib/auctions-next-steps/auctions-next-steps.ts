import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { NextStep, NextSteps } from '@marketplace/core/processes/ui';
import { BidStatus } from '@marketplace/entities/bid/model';

const STEPS: readonly NextStep<BidStatus>[] = [
  { value: 'withdrawn', label: 'Withdraw', isFinal: true },
];

/**
 * The buttons for what can be done next with bids. What people may regret asks
 * twice.
 */
@Component({
  selector: 'purchase-auctions-next-steps',
  imports: [NextSteps],
  template: `<core-next-steps
    [steps]="steps()"
    [busy]="busy()"
    (chosen)="chosen.emit($event)"
  />`,
})
export class AuctionsNextSteps {
  /** What the store says is possible now. */
  readonly statuses = input.required<readonly BidStatus[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly chosen = output<BidStatus>();

  protected readonly steps = computed(() =>
    STEPS.filter(({ value }) => this.statuses().includes(value)),
  );
}
