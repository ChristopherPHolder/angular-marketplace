import type {
  StockMovementKind,
  StockMovementStatus,
} from './stock-movement-options';

/** One stock movement, whichever source it comes from. */
export interface StockMovement {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: StockMovementStatus;
  readonly stockItemId: string;
  readonly stockItemName: string;
  readonly kind: StockMovementKind;
  readonly quantity: number;
  readonly byId: string;
  readonly byName: string;
  readonly fromPlaceId?: string;
  readonly fromPlaceName?: string;
  readonly toPlaceId?: string;
  readonly toPlaceName?: string;
  readonly reason?: string;
  readonly movedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type StockMovementDraft = Omit<
  StockMovement,
  'id' | 'stockItemName' | 'byName' | 'fromPlaceName' | 'toPlaceName' | 'status'
> & {
  /** Without it, a new one starts as `planned`. */
  readonly status?: StockMovementStatus;
};
