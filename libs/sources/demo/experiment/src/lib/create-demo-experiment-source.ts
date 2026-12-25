import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Experiment,
  EXPERIMENT_KIND,
  ExperimentDraft,
  experimentProblem,
} from '@marketplace/entities/experiment/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ExperimentRecord, makeExperiments } from './make-experiments';

/** Experiments that live in memory. What people change stays until the server stops. */
export function createDemoExperimentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Experiment, ExperimentDraft> {
  const demo = connection.market(market);

  const settle = (item: ExperimentRecord): Experiment => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(EXPERIMENT_KIND, makeExperiments, settle);

  return demoSource<Experiment, ExperimentDraft, ExperimentRecord>({
    kind: EXPERIMENT_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    problem: (after) => experimentProblem(after),
  });
}
