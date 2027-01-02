// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaPlugin } from '@marketplace/server/plugins';
import { listingServer } from '@marketplace/server/areas/listing';
import { purchaseServer } from '@marketplace/server/areas/purchase';
import { ordersServer } from '@marketplace/server/areas/orders';
import { sellingServer } from '@marketplace/server/areas/selling';
import { insightsServer } from '@marketplace/server/areas/insights';
import { servicesServer } from '@marketplace/server/areas/services';
import { accountServer } from '@marketplace/server/areas/account';
import { contentServer } from '@marketplace/server/areas/content';
import { automationServer } from '@marketplace/server/areas/automation';
import { learningServer } from '@marketplace/server/areas/learning';
import { venuesServer } from '@marketplace/server/areas/venues';
import { operationsServer } from '@marketplace/server/areas/operations';

/** The areas with something of their own on the server. */
export const areaPlugins: readonly AreaPlugin[] = [
  listingServer,
  purchaseServer,
  ordersServer,
  sellingServer,
  insightsServer,
  servicesServer,
  accountServer,
  contentServer,
  automationServer,
  learningServer,
  venuesServer,
  operationsServer,
];
