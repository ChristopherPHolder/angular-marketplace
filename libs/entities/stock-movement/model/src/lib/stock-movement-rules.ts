import type { StockMovement } from './stock-movement';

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
