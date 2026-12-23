import type { StockMovement } from './stock-movement';
import type { StockMovementStatus } from './stock-movement-options';

/** What to call one, in a list or a page title. */
export function stockMovementTitle(stockMovement: StockMovement): string {
  return `${stockMovement.stockItemName}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<StockMovementStatus, readonly StockMovementStatus[]>
> = {
  planned: ['done', 'cancelled'],
  done: [],
  cancelled: [],
};

const OPEN: readonly StockMovementStatus[] = ['planned'];

export function nextStockMovementStatuses({
  status,
}: Pick<StockMovement, 'status'>): readonly StockMovementStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canStockMovementBecome(
  { status }: Pick<StockMovement, 'status'>,
  next: StockMovementStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isStockMovementOpen({
  status,
}: Pick<StockMovement, 'status'>): boolean {
  return OPEN.includes(status);
}

/** What it does to what is in stock. A count says how much is missing or too much. */
export function stockChangeOf({
  kind,
  quantity,
  status,
}: Pick<StockMovement, 'kind' | 'quantity' | 'status'>): number {
  if (status !== 'done' || kind === 'moved') return 0;
  return kind === 'sold' || kind === 'written-off' ? -quantity : quantity;
}

/** Why it can't be like this. */
export function stockMovementProblem({
  kind,
  quantity,
  fromPlaceId,
  toPlaceId,
  reason,
}: StockMovement): string | undefined {
  if (!Number.isInteger(quantity)) return 'Only whole things can be in stock';
  if (kind !== 'counted' && quantity < 1) return 'Move at least one';
  if (kind === 'moved' && (!fromPlaceId || !toPlaceId))
    return 'Say from where to where';
  if (kind === 'moved' && fromPlaceId === toPlaceId)
    return 'It is there already';
  if (kind === 'written-off' && !reason?.trim())
    return 'Say why it is written off';
  return undefined;
}
