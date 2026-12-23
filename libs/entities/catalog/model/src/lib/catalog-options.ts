/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CatalogOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CatalogStatus = 'draft' | 'published' | 'archived';

/** In the order things usually go. */
export const CATALOG_STATUSES: readonly CatalogOption<CatalogStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'published', label: 'Published', tone: 'success' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type CatalogLanguage = 'en' | 'de' | 'es';

export const CATALOG_LANGUAGE_OPTIONS: readonly CatalogOption<CatalogLanguage>[] =
  [
    { value: 'en', label: 'English', tone: 'neutral' },
    { value: 'de', label: 'German', tone: 'neutral' },
    { value: 'es', label: 'Spanish', tone: 'neutral' },
  ];

/** How to show an answer: `catalogOption(CATALOG_STATUSES, catalog.status)`. */
export function catalogOption<Value extends string>(
  options: readonly CatalogOption<Value>[],
  value: Value,
): CatalogOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
