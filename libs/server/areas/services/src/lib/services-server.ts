import { Layer } from 'effect';
import { AreaPlugin } from '@marketplace/server/plugins';
import { fileRoutes } from './file-routes';
import { handovers } from './handovers';
import { inspectionRoutes } from './inspection-routes';
import { offerRoutes } from './offer-routes';
import { ServiceFiles } from './service-files';

/**
 * What banks, insurers, drivers, offices and inspectors answer. Everybody only
 * sees what is about themselves.
 */
export const servicesServer: AreaPlugin = {
  area: 'services',
  layer: Layer.mergeAll(
    handovers,
    inspectionRoutes,
    Layer.mergeAll(offerRoutes, fileRoutes).pipe(
      Layer.provide(ServiceFiles.layer),
    ),
  ),
};
