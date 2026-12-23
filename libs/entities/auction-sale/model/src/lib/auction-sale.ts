import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type {
  AuctionSaleKind,
  AuctionSaleStatus,
} from './auction-sale-options';

/** One auction, whichever source it comes from. */
export interface AuctionSale {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: AuctionSaleStatus;
  readonly name: string;
  readonly about: string;
  readonly cover?: Picture;
  readonly kind: AuctionSaleKind;
  readonly city?: string;
  readonly startsAt: string;
  readonly endsAt: string;
  /** From 0 to 100. */
  readonly premium: number;
  readonly lots: number;
  readonly total: Money;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type AuctionSaleDraft = Omit<
  AuctionSale,
  'id' | 'lots' | 'total' | 'status'
> & {
  /** Without it, a new one starts as `planned`. */
  readonly status?: AuctionSaleStatus;
};
