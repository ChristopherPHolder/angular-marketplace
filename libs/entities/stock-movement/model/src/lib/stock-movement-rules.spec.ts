import type { StockMovement } from './stock-movement';
import {
  canStockMovementBecome,
  isStockMovementOpen,
  nextStockMovementStatuses,
  stockChangeOf,
  stockMovementProblem,
} from './stock-movement-rules';

const stockMovement: StockMovement = {
  id: 'demo:1',
  status: 'planned',
  stockItemId: 'demo:1',
  stockItemName: 'Somebody',
  kind: 'received',
  quantity: 1,
  byId: 'demo:1',
  byName: 'Somebody',
  movedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<StockMovement> = {}): StockMovement => ({
  ...stockMovement,
  ...changes,
});

describe('the rules of a stock movement', () => {
  it('goes from planned only where it may', () => {
    const one = create({ status: 'planned' });

    expect(nextStockMovementStatuses(one)).toEqual(['done', 'cancelled']);
    expect(canStockMovementBecome(one, 'done')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isStockMovementOpen(create({ status: 'planned' }))).toBe(true);
    expect(isStockMovementOpen(create({ status: 'done' }))).toBe(false);
  });

  it('adds what comes in and takes what goes out', () => {
    const done = { status: 'done', quantity: 3 } as const;

    expect(stockChangeOf({ ...done, kind: 'received' })).toBe(3);
    expect(stockChangeOf({ ...done, kind: 'sold' })).toBe(-3);
    expect(stockChangeOf({ ...done, kind: 'moved' })).toBe(0);
    expect(stockChangeOf({ ...done, kind: 'sold', status: 'planned' })).toBe(0);
  });

  it('needs both places to move something', () => {
    const move = create({
      kind: 'moved',
      quantity: 1,
      fromPlaceId: 'demo:1',
      toPlaceId: undefined,
    });

    expect(stockMovementProblem(move)).toBe('Say from where to where');
    expect(stockMovementProblem({ ...move, toPlaceId: 'demo:1' })).toBe(
      'It is there already',
    );
    expect(
      stockMovementProblem({ ...move, toPlaceId: 'demo:2' }),
    ).toBeUndefined();
  });
});
