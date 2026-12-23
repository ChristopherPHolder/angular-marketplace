import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  STOCK_MOVEMENT_STATUSES,
  StockMovement,
  nextStockMovementStatuses,
} from '@marketplace/entities/stock-movement/model';

/** Every status one stock movement can have, where it is now and what may come next. */
@Component({
  selector: 'entity-stock-movement-flow',
  imports: [TextPipe],
  templateUrl: './stock-movement-flow.html',
  styleUrl: './stock-movement-flow.scss',
})
export class StockMovementFlow {
  readonly stockMovement = input.required<StockMovement>();

  protected readonly looking = linkedSignal(() => this.stockMovement().status);
  protected readonly steps = computed(() => {
    const next = nextStockMovementStatuses(this.stockMovement());
    return STOCK_MOVEMENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.stockMovement().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextStockMovementStatuses({
      ...this.stockMovement(),
      status: this.looking(),
    });
    return STOCK_MOVEMENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
