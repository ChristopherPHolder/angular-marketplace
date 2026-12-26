import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Training,
  TRAINING_KIND,
  TrainingDraft,
  trainingProblem,
} from '@marketplace/entities/training/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { TrainingRecord, makeTrainings } from './make-trainings';

/** Trainings that live in memory. What people change stays until the server stops. */
export function createDemoTrainingSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Training, TrainingDraft> {
  const demo = connection.market(market);

  const settle = (item: TrainingRecord): Training => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(TRAINING_KIND, makeTrainings, settle);

  return demoSource<Training, TrainingDraft, TrainingRecord>({
    kind: TRAINING_KIND,
    table,
    begin: (draft, id) => ({ status: 'open', ...draft, id }),
    settle,
    problem: (after) => trainingProblem(after),
  });
}
