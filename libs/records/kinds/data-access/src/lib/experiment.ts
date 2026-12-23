import {
  ExperimentLoader,
  ExperimentRepository,
} from '@marketplace/entities/experiment/data-access';
import {
  EXPERIMENT_STATUSES,
  Experiment,
  experimentTitle,
} from '@marketplace/entities/experiment/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load experiments, and what is worth knowing about each. */
export const experimentData = recordData<Experiment>({
  loader: ExperimentLoader,
  repository: ExperimentRepository,
  label: 'Experiment',
  failed: 'We couldn’t load the experiments',
  titleOf: experimentTitle,
  sort: '-startedAt',
  statuses: EXPERIMENT_STATUSES,
  choices: { status: EXPERIMENT_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'startedAt', label: 'Started', kind: 'date' },
    { name: 'share', label: 'Visitors in it', kind: 'percentage' },
  ],
});
