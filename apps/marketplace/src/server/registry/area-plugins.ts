// Written by `npm run libraries` from the plan. Changes are overwritten.
import { RegisteredAreaPlugin } from '@marketplace/server/plugins';
import { purchaseServer } from '@marketplace/server/areas/purchase';
import { ordersServer } from '@marketplace/server/areas/orders';
import { sellingServer } from '@marketplace/server/areas/selling';
import { insightsServer } from '@marketplace/server/areas/insights';
import { servicesServer } from '@marketplace/server/areas/services';
import { accountServer } from '@marketplace/server/areas/account';
import { contentServer } from '@marketplace/server/areas/content';
import { automationServer } from '@marketplace/server/areas/automation';
import { venuesServer } from '@marketplace/server/areas/venues';
import { operationsServer } from '@marketplace/server/areas/operations';

/** The areas with routes of their own on the server. */
export const areaPlugins: readonly RegisteredAreaPlugin[] = [
  { area: 'purchase', plugin: purchaseServer },
  { area: 'orders', plugin: ordersServer },
  { area: 'selling', plugin: sellingServer },
  { area: 'insights', plugin: insightsServer },
  { area: 'services', plugin: servicesServer },
  { area: 'account', plugin: accountServer },
  { area: 'content', plugin: contentServer },
  { area: 'automation', plugin: automationServer },
  { area: 'venues', plugin: venuesServer },
  { area: 'operations', plugin: operationsServer },
];
