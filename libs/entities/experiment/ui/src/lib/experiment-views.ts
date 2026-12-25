import { KindViews } from '@marketplace/core/kinds/util';
import {
  Experiment,
  EXPERIMENT_KIND,
} from '@marketplace/entities/experiment/model';
import { ExperimentHighlight } from './experiment-highlight/experiment-highlight';

/** What only experiments have, for the views and pages that all kinds share. */
export const EXPERIMENT_VIEWS: KindViews<Experiment> = {
  kind: EXPERIMENT_KIND,
  highlight: ExperimentHighlight,
};
