import type { Experiment } from './experiment';
import { EXPERIMENT_STATUSES } from './experiment-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<Experiment>(
  {
    id: text,
    status: oneOf(EXPERIMENT_STATUSES),
    name: text,
    hypothesis: text,
    ownerId: text,
    ownerName: text,
    measure: text,
    share: number,
  },
  {
    lift: number,
    startedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readExperiment(value: unknown): Experiment | undefined {
  return read(value);
}
