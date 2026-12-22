import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { ItemKind, ItemStatus } from './item-options';

/** One item, whichever source it comes from. */
export interface Item {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ItemStatus;
  readonly name: string;
  readonly number: string;
  readonly barcode?: string;
  readonly kind: ItemKind;
  readonly brand?: string;
  readonly description?: string;
  readonly categoryId: string;
  readonly categoryName: string;
  readonly pictures: readonly Picture[];
  readonly price: Money;
  /** In grams. */
  readonly weight?: number;
  readonly missing: readonly string[];
  /** From 0 to 100. */
  readonly completeness: number;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ItemDraft = Omit<
  Item,
  'id' | 'categoryName' | 'missing' | 'completeness' | 'updatedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: ItemStatus;
};
