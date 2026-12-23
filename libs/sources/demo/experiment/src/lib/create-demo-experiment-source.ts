import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ExperimentSource } from '@marketplace/entities/experiment/contract';
import {
  Experiment,
  ExperimentDraft,
  canExperimentBecome,
  experimentTitle,
  selectExperiments,
  experimentProblem,
} from '@marketplace/entities/experiment/model';

import { ExperimentRecord, makeExperiments } from './make-experiments';

/** Experiments that live in memory. What people change stays until the server stops. */
export function createDemoExperimentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ExperimentSource {
  const demo = connection.market(market);

  const settle = (item: ExperimentRecord): Experiment => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Experiment>(
    'experiment',
    experimentTitle,
    (start, chance) => makeExperiments(start, chance).map(settle),
  );

  return demoSource<Experiment, ExperimentDraft, ExperimentRecord>({
    label: 'experiment',
    table,
    select: selectExperiments,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,

    canBecome: canExperimentBecome,
    problem: (after) => experimentProblem(after),
  });
}
