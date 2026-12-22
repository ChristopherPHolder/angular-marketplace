/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CollectionOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CollectionStatus = 'draft' | 'published' | 'archived';

/** In the order things usually go. */
export const COLLECTION_STATUSES: readonly CollectionOption<CollectionStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'published', label: 'Published', tone: 'success' },
    { value: 'archived', label: 'Archived', tone: 'neutral' },
  ];

export type CollectionKind = 'editorial' | 'automatic' | 'seasonal';

export const COLLECTION_KIND_OPTIONS: readonly CollectionOption<CollectionKind>[] =
  [
    { value: 'editorial', label: 'Picked by us', tone: 'primary' },
    { value: 'automatic', label: 'Automatic', tone: 'neutral' },
    { value: 'seasonal', label: 'Seasonal', tone: 'success' },
  ];

/** How to show an answer: `collectionOption(COLLECTION_STATUSES, collection.status)`. */
export function collectionOption<Value extends string>(
  options: readonly CollectionOption<Value>[],
  value: Value,
): CollectionOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
