import type { Item } from './item';
import {
  canItemBecome,
  isBarcodeValid,
  isItemOpen,
  itemCompleteness,
  itemProblem,
  missingItemDetails,
  nextItemStatuses,
} from './item-rules';

const item: Item = {
  id: 'demo:1',
  status: 'draft',
  name: 'Comet 3',
  number: 'N-1001',
  kind: 'single',
  categoryId: 'demo:1',
  categoryName: 'Somebody',
  pictures: [],
  price: { amount: 20, currency: 'EUR' },
  missing: ['A description'],
  completeness: 40,
  updatedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Item> = {}): Item => ({ ...item, ...changes });

describe('the rules of an item', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextItemStatuses(one)).toEqual(['review']);
    expect(canItemBecome(one, 'review')).toBe(true);
    expect(canItemBecome(one, 'approved')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isItemOpen(create({ status: 'draft' }))).toBe(true);
    expect(isItemOpen(create({ status: 'approved' }))).toBe(false);
  });

  it('says what is missing', () => {
    const known = create({
      description: 'It glows.',
      brand: 'Velmora',
      barcode: '2000000010014',
      weight: 400,
    });

    expect(missingItemDetails(create({ description: ' ' }))).toContain(
      'A description',
    );
    expect(missingItemDetails({ ...known, pictures: [] })).toEqual([
      'A picture',
    ]);
    expect(itemCompleteness({ ...known, pictures: [] })).toBe(80);
  });

  it('checks the last digit of a barcode', () => {
    expect(isBarcodeValid('2000000010014')).toBe(true);
    expect(isBarcodeValid('2000000010015')).toBe(false);
    expect(isBarcodeValid('20000')).toBe(false);
  });

  it('is only approved when people can read what it is', () => {
    expect(itemProblem(create({ status: 'approved' }))).toBe(
      'Nobody can approve it without a description',
    );
    expect(
      itemProblem(create({ status: 'approved', description: 'It glows.' })),
    ).toBeUndefined();
    expect(itemProblem(create({ barcode: '123' }))).toBe(
      'This isn’t a barcode',
    );
  });
});
