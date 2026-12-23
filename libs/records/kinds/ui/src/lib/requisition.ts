import {
  RequisitionCard,
  RequisitionHighlight,
  RequisitionInspector,
  RequisitionLabel,
  RequisitionRow,
  RequisitionTile,
  RequisitionWays,
} from '@marketplace/entities/requisition/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws requisitions. */
export const requisitionViews: RecordViews = {
  input: 'requisition',
  inputs: 'requisitions',
  ways: RequisitionWays,
  row: RequisitionRow,
  card: RequisitionCard,
  label: RequisitionLabel,
  inspector: RequisitionInspector,
  looks: [
    RequisitionLabel,
    RequisitionHighlight,
    RequisitionCard,
    RequisitionTile,
  ],
};
