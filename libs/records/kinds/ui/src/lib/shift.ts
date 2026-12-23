import {
  ShiftCard,
  ShiftHighlight,
  ShiftInspector,
  ShiftLabel,
  ShiftRow,
  ShiftWays,
} from '@marketplace/entities/shift/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws shifts. */
export const shiftViews: RecordViews = {
  input: 'shift',
  inputs: 'shifts',
  ways: ShiftWays,
  row: ShiftRow,
  card: ShiftCard,
  label: ShiftLabel,
  inspector: ShiftInspector,
  looks: [ShiftLabel, ShiftHighlight, ShiftCard],
};
