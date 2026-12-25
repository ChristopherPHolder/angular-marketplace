import { describeKind } from '@marketplace/core/kinds/util';

import type { ApiKey } from './api-key';
import { API_KEY_MODE_OPTIONS, API_KEY_STATUSES } from './api-key-options';

/** Everything the shared views, pages, stores and sources know about API keys. */
export const API_KEY_KIND = describeKind<ApiKey>({
  name: 'api-key',
  plural: 'api-keys',
  label: 'API key',
  labelMany: 'API keys',
  icon: 'key',
  title: 'name',
  sort: '-createdAt',
  search: ['name', 'hint', 'ownerName'],
  statuses: API_KEY_STATUSES,
  look: {
    subtitle: 'hint',
    facts: ['mode', 'requests', 'lastUsedAt'],
    moment: 'createdAt',
    highlighted: ['scopes'],
    usual: 'active',
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'ownerId',
      label: 'Belongs to',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    {
      name: 'appId',
      label: 'App',
      kind: 'reference',
      optional: true,
      to: 'app',
      nameField: 'appName',
    },
    {
      name: 'mode',
      label: 'For',
      kind: 'choice',
      options: API_KEY_MODE_OPTIONS,
    },
    { name: 'hint', label: 'Looks like', kind: 'text', system: true },
    { name: 'scopes', label: 'What it may do', kind: 'list' },
    { name: 'addresses', label: 'Only from', kind: 'list' },
    {
      name: 'requestsPerMinute',
      label: 'Most requests in a minute',
      kind: 'number',
    },
    {
      name: 'requests',
      label: 'Requests this month',
      kind: 'number',
      system: true,
    },
    { name: 'createdAt', label: 'Made', kind: 'date', system: true },
    { name: 'expiresAt', label: 'Valid until', kind: 'date', optional: true },
    {
      name: 'lastUsedAt',
      label: 'Last used',
      kind: 'date',
      optional: true,
      system: true,
    },
  ],
});
