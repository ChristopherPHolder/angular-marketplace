import {
  AttributeDefinition,
  FilterValue,
  FilterValues,
  isFilterSet,
} from '@marketplace/core/catalog/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';

/** One thing the results are narrowed down by. */
export interface ActiveFilter {
  readonly name: string;
  readonly label: string;
  readonly value: FilterValue;
  /** What the catalog says about it. Prices and the like are no attributes. */
  readonly attribute?: AttributeDefinition;
}

const NAMES: Readonly<Record<string, string>> = {
  type: 'What',
  price: 'Price',
  currency: 'Currency',
  saleMode: 'How to buy',
  categoryId: 'Category',
  sellerId: 'Seller',
};

/** Those that are set, with what people call them. */
export function activeFilters(
  filters: FilterValues,
  { catalog }: Pick<MarketConfiguration, 'catalog'>,
): readonly ActiveFilter[] {
  const attributes = Object.values(catalog).flatMap((type) => type.attributes);
  return Object.entries(filters)
    .filter(([, value]) => isFilterSet(value))
    .map(([name, value]) => {
      const attribute = attributes.find((one) => one.name === name);
      return {
        name,
        value,
        attribute,
        label: attribute?.label ?? NAMES[name] ?? name,
      };
    });
}
