import {
  TrainingCard,
  TrainingHighlight,
  TrainingInspector,
  TrainingLabel,
  TrainingRow,
  TrainingWays,
} from '@marketplace/entities/training/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws trainings. */
export const trainingViews: RecordViews = {
  input: 'training',
  inputs: 'trainings',
  ways: TrainingWays,
  row: TrainingRow,
  card: TrainingCard,
  label: TrainingLabel,
  inspector: TrainingInspector,
  looks: [TrainingLabel, TrainingHighlight, TrainingCard],
};
