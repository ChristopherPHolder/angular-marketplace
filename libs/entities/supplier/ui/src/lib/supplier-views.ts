import { KindViews } from '@marketplace/core/kinds/util';
import { Supplier, SUPPLIER_KIND } from '@marketplace/entities/supplier/model';
import { SupplierHighlight } from './supplier-highlight/supplier-highlight';

/** What only suppliers have, for the views and pages that all kinds share. */
export const SUPPLIER_VIEWS: KindViews<Supplier> = {
  kind: SUPPLIER_KIND,
  highlight: SupplierHighlight,
};
