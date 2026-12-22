import type { StockRow } from './stock';
import type { DealerRow } from './dealers';
import type { PhotoRow } from './photos';

/** What can be asked for, by its name in their addresses. */
export interface DealerFeedRecords {
  readonly stock: StockRow;
  readonly dealers: DealerRow;
  readonly photos: PhotoRow;
}
export type DealerFeedResource = keyof DealerFeedRecords;
