import {
  DeliveryAreaCard,
  DeliveryAreaHighlight,
  DeliveryAreaInspector,
  DeliveryAreaLabel,
  DeliveryAreaRow,
  DeliveryAreaTile,
  DeliveryAreaWays,
} from '@marketplace/entities/delivery-area/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws delivery areas. */
export const deliveryAreaViews: RecordViews = {
  input: 'deliveryArea',
  inputs: 'deliveryAreas',
  ways: DeliveryAreaWays,
  row: DeliveryAreaRow,
  card: DeliveryAreaCard,
  label: DeliveryAreaLabel,
  inspector: DeliveryAreaInspector,
  looks: [
    DeliveryAreaLabel,
    DeliveryAreaHighlight,
    DeliveryAreaCard,
    DeliveryAreaTile,
  ],
};
