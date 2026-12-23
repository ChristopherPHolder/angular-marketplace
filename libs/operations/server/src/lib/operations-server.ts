import { AreaPlugin } from '@marketplace/server/plugins';
import { disputeRoutes } from './disputes/dispute-routes';
import { moderationRoutes } from './moderation/moderation-routes';

/** What the people who keep a market safe need besides its data. */
export const operationsServer: AreaPlugin = async (app, options) => {
  await app.register(disputeRoutes, { ...options, prefix: '/disputes' });
  await app.register(moderationRoutes, { ...options, prefix: '/moderation' });
};
