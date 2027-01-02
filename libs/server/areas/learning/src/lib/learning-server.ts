import type { AreaPlugin } from '@marketplace/server/plugins';
import { exerciseRoutes } from './exercises/exercise-routes';

/** Keeps the exercises people make, and lets whoever has the link play. */
export const learningServer: AreaPlugin = {
  area: 'learning',
  layer: exerciseRoutes,
};
