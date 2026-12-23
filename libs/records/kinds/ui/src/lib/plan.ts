import {
  PlanCard,
  PlanHighlight,
  PlanInspector,
  PlanLabel,
  PlanRow,
  PlanTile,
  PlanWays,
} from '@marketplace/entities/plan/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws plans. */
export const planViews: RecordViews = {
  input: 'plan',
  inputs: 'plans',
  ways: PlanWays,
  row: PlanRow,
  card: PlanCard,
  label: PlanLabel,
  inspector: PlanInspector,
  looks: [PlanLabel, PlanHighlight, PlanCard, PlanTile],
};
