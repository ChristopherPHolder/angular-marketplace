import { KindViews } from '@marketplace/core/kinds/util';
import {
  Consignment,
  CONSIGNMENT_KIND,
} from '@marketplace/entities/consignment/model';
import { ConsignmentHighlight } from './consignment-highlight/consignment-highlight';

/** What only consignments have, for the views and pages that all kinds share. */
export const CONSIGNMENT_VIEWS: KindViews<Consignment> = {
  kind: CONSIGNMENT_KIND,
  highlight: ConsignmentHighlight,
};
