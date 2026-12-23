/** What a market can choose about this widget. */
export interface CatalogPreviewOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CATALOG_PREVIEW_DEFAULTS: CatalogPreviewOptions = {
  title: 'Catalogs for customers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCatalogPreviewOptions(
  options: Partial<CatalogPreviewOptions> = {},
): CatalogPreviewOptions {
  const chosen = { ...CATALOG_PREVIEW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
