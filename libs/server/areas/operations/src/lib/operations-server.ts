import { Layer } from 'effect';
import { AreaPlugin } from '@marketplace/server/plugins';
import { disputeRoutes } from './disputes/dispute-routes';
import { fraudRoutes } from './fraud/fraud-routes';
import { moderationRoutes } from './moderation/moderation-routes';

/** What the people who keep a market safe need besides its data. */
export const operationsServer: AreaPlugin = {
  area: 'operations',
  layer: Layer.mergeAll(disputeRoutes, fraudRoutes, moderationRoutes),
};
