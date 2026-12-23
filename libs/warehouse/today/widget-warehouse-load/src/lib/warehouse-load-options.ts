/** What a market can choose about this widget. */
export interface WarehouseLoadOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAREHOUSE_LOAD_DEFAULTS: WarehouseLoadOptions = {
  title: 'Load of the warehouse',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWarehouseLoadOptions(
  options: Partial<WarehouseLoadOptions> = {},
): WarehouseLoadOptions {
  return { ...WAREHOUSE_LOAD_DEFAULTS, ...options };
}
