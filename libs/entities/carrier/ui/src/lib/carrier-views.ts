import { KindViews } from '@marketplace/core/kinds/util';
import { Carrier, CARRIER_KIND } from '@marketplace/entities/carrier/model';
import { CarrierHighlight } from './carrier-highlight/carrier-highlight';

/** What only carriers have, for the views and pages that all kinds share. */
export const CARRIER_VIEWS: KindViews<Carrier> = {
  kind: CARRIER_KIND,
  highlight: CarrierHighlight,
};
