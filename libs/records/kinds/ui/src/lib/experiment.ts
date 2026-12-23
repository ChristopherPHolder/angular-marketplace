import {
  ExperimentCard,
  ExperimentHighlight,
  ExperimentInspector,
  ExperimentLabel,
  ExperimentRow,
  ExperimentTile,
  ExperimentWays,
} from '@marketplace/entities/experiment/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws experiments. */
export const experimentViews: RecordViews = {
  input: 'experiment',
  inputs: 'experiments',
  ways: ExperimentWays,
  row: ExperimentRow,
  card: ExperimentCard,
  label: ExperimentLabel,
  inspector: ExperimentInspector,
  looks: [ExperimentLabel, ExperimentHighlight, ExperimentCard, ExperimentTile],
};
