import { AreaPlugin } from '@marketplace/server/plugins';
import { moderationRoutes } from './moderation/moderation-routes';

/** What the people who keep a market safe need besides its data. */
export const operationsServer: AreaPlugin = async (app, options) => {
  await app.register(moderationRoutes, { ...options, prefix: '/moderation' });
};
