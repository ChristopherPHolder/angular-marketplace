import type { CatalogLanguage, CatalogStatus } from './catalog-options';

/** One catalog, whichever source it comes from. */
export interface Catalog {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CatalogStatus;
  readonly name: string;
  readonly summary?: string;
  readonly companyId?: string;
  readonly companyName?: string;
  readonly listingIds: readonly string[];
  readonly language: CatalogLanguage;
  readonly validUntil?: string;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CatalogDraft = Omit<
  Catalog,
  'id' | 'companyName' | 'updatedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: CatalogStatus;
};
