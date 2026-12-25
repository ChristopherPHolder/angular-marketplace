import { describeKind } from '@marketplace/core/kinds/util';

import type { InstalledApp } from './installed-app';
import { INSTALLED_APP_STATUSES } from './installed-app-options';

/** Everything the shared views, pages, stores and sources know about installed apps. */
export const INSTALLED_APP_KIND = describeKind<InstalledApp>({
  name: 'installed-app',
  plural: 'installed-apps',
  label: 'Installed app',
  labelMany: 'Installed apps',
  icon: 'puzzle',
  title: 'appName',
  sort: 'installedAt',
  search: ['appName', 'installedByName'],
  statuses: INSTALLED_APP_STATUSES,
  look: {
    subtitle: 'installedByName',
    facts: ['version', 'requests', 'lastUsedAt'],
    moment: 'installedAt',
    highlighted: ['permissions'],
    usual: 'active',
  },
  fields: [
    {
      name: 'appId',
      label: 'App',
      kind: 'reference',
      to: 'app',
      nameField: 'appName',
    },
    {
      name: 'installedById',
      label: 'Installed by',
      kind: 'reference',
      to: 'user',
      nameField: 'installedByName',
      isOwner: true,
    },
    { name: 'version', label: 'Version', kind: 'number', system: true },
    { name: 'permissions', label: 'What it may do', kind: 'list' },
    {
      name: 'askedFor',
      label: 'What it asks for now',
      kind: 'list',
      system: true,
    },
    { name: 'settings', label: 'Settings', kind: 'record' },
    {
      name: 'requests',
      label: 'Requests this month',
      kind: 'number',
      system: true,
    },
    { name: 'installedAt', label: 'Installed', kind: 'date', system: true },
    {
      name: 'lastUsedAt',
      label: 'Last used',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
