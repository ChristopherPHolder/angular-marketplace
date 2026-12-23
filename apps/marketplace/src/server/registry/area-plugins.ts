// Written by `npm run libraries` from the plan. Changes are overwritten.
import { RegisteredAreaPlugin } from '@marketplace/server/plugins';
import { insightsServer } from '@marketplace/insights/server';
import { servicesServer } from '@marketplace/services/server';
import { automationServer } from '@marketplace/automation/server';
import { venuesServer } from '@marketplace/venues/server';
import { operationsServer } from '@marketplace/operations/server';

/** The areas with routes of their own on the server. */
export const areaPlugins: readonly RegisteredAreaPlugin[] = [
  { area: 'insights', plugin: insightsServer },
  { area: 'services', plugin: servicesServer },
  { area: 'automation', plugin: automationServer },
  { area: 'venues', plugin: venuesServer },
  { area: 'operations', plugin: operationsServer },
];
