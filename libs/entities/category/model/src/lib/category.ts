import type { Picture } from '@marketplace/core/media/util';
import type { CategoryStatus } from './category-options';

/** One category, whichever source it comes from. */
export interface Category {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CategoryStatus;
  readonly name: string;
  readonly path: string;
  readonly parentId?: string;
  readonly parentName?: string;
  readonly marketId: string;
  readonly marketName: string;
  readonly description?: string;
  readonly picture?: Picture;
  readonly types: readonly string[];
  readonly position: number;
  readonly listings: number;
  readonly featured: boolean;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CategoryDraft = Omit<
  Category,
  'id' | 'parentName' | 'marketId' | 'marketName' | 'listings' | 'status'
> & {
  /** Without it, a new one starts as `visible`. */
  readonly status?: CategoryStatus;
};
