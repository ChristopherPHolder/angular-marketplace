import { KindViews } from '@marketplace/core/kinds/util';
import {
  SupplierPrice,
  SUPPLIER_PRICE_KIND,
} from '@marketplace/entities/supplier-price/model';
import { SupplierPriceHighlight } from './supplier-price-highlight/supplier-price-highlight';

/** What only supplier prices have, for the views and pages that all kinds share. */
export const SUPPLIER_PRICE_VIEWS: KindViews<SupplierPrice> = {
  kind: SUPPLIER_PRICE_KIND,
  highlight: SupplierPriceHighlight,
};
