import {
  GoalCard,
  GoalHighlight,
  GoalInspector,
  GoalLabel,
  GoalRow,
  GoalTile,
  GoalWays,
} from '@marketplace/entities/goal/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws goals. */
export const goalViews: RecordViews = {
  input: 'goal',
  inputs: 'goals',
  ways: GoalWays,
  row: GoalRow,
  card: GoalCard,
  label: GoalLabel,
  inspector: GoalInspector,
  looks: [GoalLabel, GoalHighlight, GoalCard, GoalTile],
};
