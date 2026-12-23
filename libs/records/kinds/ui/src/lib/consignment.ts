import {
  ConsignmentCard,
  ConsignmentHighlight,
  ConsignmentInspector,
  ConsignmentLabel,
  ConsignmentRow,
  ConsignmentWays,
} from '@marketplace/entities/consignment/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws consignments. */
export const consignmentViews: RecordViews = {
  input: 'consignment',
  inputs: 'consignments',
  ways: ConsignmentWays,
  row: ConsignmentRow,
  card: ConsignmentCard,
  label: ConsignmentLabel,
  inspector: ConsignmentInspector,
  looks: [ConsignmentLabel, ConsignmentHighlight, ConsignmentCard],
};
