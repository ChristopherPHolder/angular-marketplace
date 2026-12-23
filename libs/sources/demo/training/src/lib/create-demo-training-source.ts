import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { TrainingSource } from '@marketplace/entities/training/contract';
import {
  Training,
  TrainingDraft,
  canTrainingBecome,
  trainingTitle,
  selectTrainings,
  trainingProblem,
} from '@marketplace/entities/training/model';

import { TrainingRecord, makeTrainings } from './make-trainings';

/** Trainings that live in memory. What people change stays until the server stops. */
export function createDemoTrainingSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): TrainingSource {
  const demo = connection.market(market);

  const settle = (item: TrainingRecord): Training => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<Training>(
    'training',
    trainingTitle,
    (start, chance) => makeTrainings(start, chance).map(settle),
  );

  return demoSource<Training, TrainingDraft, TrainingRecord>({
    label: 'training',
    table,
    select: selectTrainings,
    begin: (draft, id) => ({ status: 'open', ...draft, id }),
    settle,

    canBecome: canTrainingBecome,
    problem: (after) => trainingProblem(after),
  });
}
