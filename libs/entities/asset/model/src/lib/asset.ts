import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { AssetCondition, AssetKind, AssetStatus } from './asset-options';

/** One thing to lend, whichever source it comes from. */
export interface Asset {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: AssetStatus;
  readonly name: string;
  readonly tag: string;
  readonly kind: AssetKind;
  readonly storeId?: string;
  readonly storeName?: string;
  readonly picture?: Picture;
  readonly dayRate: Money;
  readonly deposit: Money;
  readonly condition: AssetCondition;
  readonly serviceDueAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type AssetDraft = Omit<Asset, 'id' | 'storeName' | 'status'> & {
  /** Without it, a new one starts as `available`. */
  readonly status?: AssetStatus;
};
