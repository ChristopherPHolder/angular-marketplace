import { Layer } from 'effect';
import { onEntityChanges } from '@marketplace/server/open-market';
import { liveRoutes } from './live-routes';
import { tellEverybody } from './tell-everybody';
import { tellPeople } from './tell-people';

/** The connections, and whoever has something to say on them when things change. */
export const liveUpdates = Layer.mergeAll(
  liveRoutes,
  onEntityChanges(tellPeople),
  onEntityChanges(tellEverybody),
);
