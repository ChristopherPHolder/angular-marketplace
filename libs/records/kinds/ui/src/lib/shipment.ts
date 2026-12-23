import {
  ShipmentCard,
  ShipmentHighlight,
  ShipmentInspector,
  ShipmentLabel,
  ShipmentRow,
  ShipmentTile,
  ShipmentWays,
} from '@marketplace/entities/shipment/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws deliveries. */
export const shipmentViews: RecordViews = {
  input: 'shipment',
  inputs: 'shipments',
  ways: ShipmentWays,
  row: ShipmentRow,
  card: ShipmentCard,
  label: ShipmentLabel,
  inspector: ShipmentInspector,
  looks: [ShipmentLabel, ShipmentHighlight, ShipmentCard, ShipmentTile],
};
