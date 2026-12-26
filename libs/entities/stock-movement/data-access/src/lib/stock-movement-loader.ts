import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { StockMovement } from '@marketplace/entities/stock-movement/model';
import { StockMovementRepository } from './stock-movement-repository';

/** Loads stock movements for a page, and follows what is asked for. */
@Service()
export class StockMovementLoader extends KindLoader<StockMovement> {
  protected readonly repository = inject(StockMovementRepository);
}
