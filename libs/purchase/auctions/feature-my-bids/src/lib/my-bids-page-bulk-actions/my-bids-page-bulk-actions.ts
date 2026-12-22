import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { BulkActions } from '@marketplace/core/tables/ui';
import { Bid, BidStatus, canBidBecome } from '@marketplace/entities/bid/model';

const STEPS: readonly { readonly value: BidStatus; readonly label: string }[] =
  [{ value: 'withdrawn', label: 'Withdraw' }];

/**
 * Offers only the steps at least one of the chosen ones can take, with how
 * many that are.
 */
@Component({
  selector: 'purchase-my-bids-page-bulk-actions',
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
export class MyBidsPageBulkActions {
  readonly chosen = input.required<readonly Bid[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly moved = output<BidStatus>();
  readonly removed = output();
  readonly cleared = output();

  protected readonly steps = computed(() =>
    STEPS.map((step) => ({
      ...step,
      count: this.chosen().filter(
        (one) => one.status !== step.value && canBidBecome(one, step.value),
      ).length,
    })).filter(({ count }) => count > 0),
  );
}
