/** The parameters of an address, by name. */
export type AddressParams = Readonly<Record<string, string>>;

/** How a value stands in the address, so that a link brings it back. */
export interface InAddress<T> {
  readonly write: (value: T) => AddressParams;
  /** People edit addresses: answer `undefined` for what makes no sense. */
  readonly read: (params: AddressParams) => T | undefined;
}

/** One thing widgets of a page share. Plain data, because the server sends it along. */
export interface PageKey<T> {
  readonly kind: 'value';
  readonly name: string;
  /** Only for what may be seen by whoever gets the link. Never anything personal. */
  readonly address?: InAddress<T>;
}

/** Something many widgets of a page add to, such as what makes up the price. */
export interface PageList<T> {
  readonly kind: 'list';
  readonly name: string;
  /** Only for the type. There is never anything in it. */
  readonly entry?: T;
}

/**
 * Names something a page's widgets share. Export it from where all of them can
 * import it, such as the model of an entity:
 *
 * ```ts
 * export const CHOSEN_QUANTITY = pageKey<number>('quantity');
 * ```
 */
export function pageKey<T>(
  name: string,
  options: { readonly address?: InAddress<T> } = {},
): PageKey<T> {
  return { kind: 'value', name, ...options };
}

/** `export const PRICE_PARTS = pageList<PricePart>('price-parts')` */
export function pageList<T extends object>(name: string): PageList<T> {
  return { kind: 'list', name };
}
