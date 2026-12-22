import type { AttributeDefinition } from '@marketplace/core/catalog/util';

/** An attribute only a kit asks for, with a value that shows what it can do. */
export interface KitAttribute extends AttributeDefinition {
  readonly example?: unknown;
}

/**
 * By kit: what its widgets look for in a listing, besides the market's own catalog.
 * Under `listing` is what any kind of listing may have.
 */
export const KIT_ATTRIBUTES: Readonly<Record<string, readonly KitAttribute[]>> =
  {};
