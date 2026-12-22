export interface TableColumn<T> {
  readonly key: string;
  readonly label: string;
  /** What to sort by, and what to show unless the column has its own cell. */
  readonly value: (
    row: T,
  ) => string | number | boolean | Date | null | undefined;
  /** `end` for numbers, so their digits line up. */
  readonly align?: 'start' | 'end';
  readonly isSortable?: boolean;
}
