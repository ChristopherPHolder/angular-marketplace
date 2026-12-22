import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { BulkActions } from '@marketplace/core/tables/ui';
import {
  Offer,
  OfferStatus,
  canOfferBecome,
} from '@marketplace/entities/offer/model';

const STEPS: readonly {
  readonly value: OfferStatus;
  readonly label: string;
}[] = [
  { value: 'countered', label: 'Ask for more' },
  { value: 'accepted', label: 'Accept' },
  { value: 'declined', label: 'Decline' },
  { value: 'withdrawn', label: 'Withdraw' },
];

/**
 * Offers only the steps at least one of the chosen ones can take, with how
 * many that are.
 */
@Component({
  selector: 'purchase-my-offers-page-bulk-actions',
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
export class MyOffersPageBulkActions {
  readonly chosen = input.required<readonly Offer[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly moved = output<OfferStatus>();
  readonly removed = output();
  readonly cleared = output();

  protected readonly steps = computed(() =>
    STEPS.map((step) => ({
      ...step,
      count: this.chosen().filter(
        (one) => one.status !== step.value && canOfferBecome(one, step.value),
      ).length,
    })).filter(({ count }) => count > 0),
  );
}
