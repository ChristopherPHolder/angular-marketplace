import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  StockMovement,
  StockMovementDraft,
  STOCK_MOVEMENT_KIND,
} from '@marketplace/entities/stock-movement/model';

/** The stock movements of the current market, from our own backend. */
@Service()
export class StockMovementRepository extends KindRepository<
  StockMovement,
  StockMovementDraft
> {
  readonly kind = STOCK_MOVEMENT_KIND;
}
