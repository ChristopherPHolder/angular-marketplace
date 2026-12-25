import { KindViews } from '@marketplace/core/kinds/util';
import {
  Requisition,
  REQUISITION_KIND,
} from '@marketplace/entities/requisition/model';
import { RequisitionHighlight } from './requisition-highlight/requisition-highlight';

/** What only requisitions have, for the views and pages that all kinds share. */
export const REQUISITION_VIEWS: KindViews<Requisition> = {
  kind: REQUISITION_KIND,
  highlight: RequisitionHighlight,
};
