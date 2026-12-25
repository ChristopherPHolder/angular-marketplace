import { KindViews } from '@marketplace/core/kinds/util';
import { Shipment, SHIPMENT_KIND } from '@marketplace/entities/shipment/model';
import { ShipmentHighlight } from './shipment-highlight/shipment-highlight';
import { ShipmentInside } from './shipment-inside/shipment-inside';

/** What only deliveries have, for the views and pages that all kinds share. */
export const SHIPMENT_VIEWS: KindViews<Shipment> = {
  kind: SHIPMENT_KIND,
  highlight: ShipmentHighlight,
  inside: ShipmentInside,
};
