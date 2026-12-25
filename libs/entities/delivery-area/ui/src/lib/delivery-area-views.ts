import { KindViews } from '@marketplace/core/kinds/util';
import {
  DeliveryArea,
  DELIVERY_AREA_KIND,
} from '@marketplace/entities/delivery-area/model';
import { DeliveryAreaHighlight } from './delivery-area-highlight/delivery-area-highlight';

/** What only delivery areas have, for the views and pages that all kinds share. */
export const DELIVERY_AREA_VIEWS: KindViews<DeliveryArea> = {
  kind: DELIVERY_AREA_KIND,
  highlight: DeliveryAreaHighlight,
};
