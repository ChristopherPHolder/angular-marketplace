import {
  TaskCard,
  TaskHighlight,
  TaskInspector,
  TaskLabel,
  TaskRow,
  TaskTile,
  TaskWays,
} from '@marketplace/entities/task/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws tasks. */
export const taskViews: RecordViews = {
  input: 'task',
  inputs: 'tasks',
  ways: TaskWays,
  row: TaskRow,
  card: TaskCard,
  label: TaskLabel,
  inspector: TaskInspector,
  looks: [TaskLabel, TaskHighlight, TaskCard, TaskTile],
};
