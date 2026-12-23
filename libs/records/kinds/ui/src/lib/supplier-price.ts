import {
  SupplierPriceCard,
  SupplierPriceHighlight,
  SupplierPriceInspector,
  SupplierPriceLabel,
  SupplierPriceRow,
  SupplierPriceWays,
} from '@marketplace/entities/supplier-price/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws supplier prices. */
export const supplierPriceViews: RecordViews = {
  input: 'supplierPrice',
  inputs: 'supplierPrices',
  ways: SupplierPriceWays,
  row: SupplierPriceRow,
  card: SupplierPriceCard,
  label: SupplierPriceLabel,
  inspector: SupplierPriceInspector,
  looks: [SupplierPriceLabel, SupplierPriceHighlight, SupplierPriceCard],
};
