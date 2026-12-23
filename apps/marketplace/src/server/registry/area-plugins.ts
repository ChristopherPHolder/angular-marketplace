// Written by `npm run libraries` from the plan. Changes are overwritten.
import { RegisteredAreaPlugin } from '@marketplace/server/plugins';
import { purchaseServer } from '@marketplace/purchase/server';
import { ordersServer } from '@marketplace/orders/server';
import { sellingServer } from '@marketplace/selling/server';
import { insightsServer } from '@marketplace/insights/server';
import { servicesServer } from '@marketplace/services/server';
import { accountServer } from '@marketplace/account/server';
import { contentServer } from '@marketplace/content/server';
import { automationServer } from '@marketplace/automation/server';
import { venuesServer } from '@marketplace/venues/server';
import { operationsServer } from '@marketplace/operations/server';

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
