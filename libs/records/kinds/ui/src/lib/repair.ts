import {
  RepairCard,
  RepairHighlight,
  RepairInspector,
  RepairLabel,
  RepairRow,
  RepairWays,
} from '@marketplace/entities/repair/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws repairs. */
export const repairViews: RecordViews = {
  input: 'repair',
  inputs: 'repairs',
  ways: RepairWays,
  row: RepairRow,
  card: RepairCard,
  label: RepairLabel,
  inspector: RepairInspector,
  looks: [RepairLabel, RepairHighlight, RepairCard],
};
