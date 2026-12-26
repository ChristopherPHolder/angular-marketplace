import { KindViews } from '@marketplace/core/kinds/util';
import { Training, TRAINING_KIND } from '@marketplace/entities/training/model';
import { TrainingHighlight } from './training-highlight/training-highlight';

/** What only trainings have, for the views and pages that all kinds share. */
export const TRAINING_VIEWS: KindViews<Training> = {
  kind: TRAINING_KIND,
  highlight: TrainingHighlight,
};
