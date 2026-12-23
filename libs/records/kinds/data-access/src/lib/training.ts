import {
  TrainingLoader,
  TrainingRepository,
} from '@marketplace/entities/training/data-access';
import {
  TRAINING_STATUSES,
  TRAINING_TOPIC_OPTIONS,
  Training,
  trainingTitle,
} from '@marketplace/entities/training/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load trainings, and what is worth knowing about each. */
export const trainingData = recordData<Training>({
  loader: TrainingLoader,
  repository: TrainingRepository,
  label: 'Training',
  failed: 'We couldn’t load the trainings',
  titleOf: trainingTitle,
  sort: 'dueAt',
  statuses: TRAINING_STATUSES,
  choices: { status: TRAINING_STATUSES, topic: TRAINING_TOPIC_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'topic', label: 'Topic', kind: 'choice' },
    { name: 'dueAt', label: 'Due', kind: 'date' },
  ],
});
