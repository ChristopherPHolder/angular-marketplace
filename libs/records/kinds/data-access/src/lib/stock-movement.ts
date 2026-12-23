import {
  StockMovementLoader,
  StockMovementRepository,
} from '@marketplace/entities/stock-movement/data-access';
import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  STOCK_MOVEMENT_STATUSES,
  StockMovement,
  stockMovementTitle,
} from '@marketplace/entities/stock-movement/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load stock movements, and what is worth knowing about each. */
export const stockMovementData = recordData<StockMovement>({
  loader: StockMovementLoader,
  repository: StockMovementRepository,
  label: 'Stock movement',
  failed: 'We couldn’t load the stock movements',
  titleOf: stockMovementTitle,
  sort: '-movedAt',
  statuses: STOCK_MOVEMENT_STATUSES,
  choices: {
    status: STOCK_MOVEMENT_STATUSES,
    kind: STOCK_MOVEMENT_KIND_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'movedAt', label: 'When', kind: 'date' },
  ],
});
