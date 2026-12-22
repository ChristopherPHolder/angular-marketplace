import type { Product, ProductInput } from './products';
import type { ShopCollection, ShopCollectionInput } from './collections';
import type { Lookbook, LookbookInput } from './lookbooks';
import type { ShopFile, ShopFileInput } from './files';
import type { ShopOrder, ShopOrderInput } from './orders';
import type { Discount, DiscountInput } from './discounts';
import type { Customer, CustomerInput } from './customers';

/** What can be asked for, by its name in their addresses. */
export interface CommercePlatformRecords {
  readonly products: Product;
  readonly collections: ShopCollection;
  readonly lookbooks: Lookbook;
  readonly files: ShopFile;
  readonly orders: ShopOrder;
  readonly discounts: Discount;
  readonly customers: Customer;
}
export type CommercePlatformResource = keyof CommercePlatformRecords;

/** What can be made and changed. */
export interface CommercePlatformInputs {
  readonly products: ProductInput;
  readonly collections: ShopCollectionInput;
  readonly lookbooks: LookbookInput;
  readonly files: ShopFileInput;
  readonly orders: ShopOrderInput;
  readonly discounts: DiscountInput;
  readonly customers: CustomerInput;
}
