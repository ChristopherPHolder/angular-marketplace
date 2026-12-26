import { Effect, Layer } from 'effect';
import {
  AreaPlugin,
  lookAfterMarkets,
  onChanges,
} from '@marketplace/server/plugins';
import { WorkflowRunners, automationRoutes } from './automation-routes';

const listener = onChanges((change, market) =>
  WorkflowRunners.use(({ runnerOf }) =>
    Effect.flatMap(runnerOf(market), ({ hear }) => hear(change)),
  ),
);

/** Looks after schedules and whoever waits. */
const clock = lookAfterMarkets({
  every: '1 minute',
  what: 'schedules and waiting runs',
  look: (market) =>
    WorkflowRunners.use(({ runnerOf }) =>
      Effect.flatMap(runnerOf(market), ({ look }) => look()),
    ),
});

/** Publishes and runs workflows, and asks people who have to agree. */
export const automationServer: AreaPlugin = {
  area: 'automation',
  layer: Layer.mergeAll(automationRoutes, listener, clock).pipe(
    Layer.provide(WorkflowRunners.layer),
  ),
};
