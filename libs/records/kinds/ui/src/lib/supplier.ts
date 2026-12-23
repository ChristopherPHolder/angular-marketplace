import {
  SupplierCard,
  SupplierHighlight,
  SupplierInspector,
  SupplierLabel,
  SupplierRow,
  SupplierTile,
  SupplierWays,
} from '@marketplace/entities/supplier/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws suppliers. */
export const supplierViews: RecordViews = {
  input: 'supplier',
  inputs: 'suppliers',
  ways: SupplierWays,
  row: SupplierRow,
  card: SupplierCard,
  label: SupplierLabel,
  inspector: SupplierInspector,
  looks: [SupplierLabel, SupplierHighlight, SupplierCard, SupplierTile],
};
