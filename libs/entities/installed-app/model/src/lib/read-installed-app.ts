import type { InstalledApp } from './installed-app';
import { INSTALLED_APP_STATUSES } from './installed-app-options';
import { listOf, moment, number, object, oneOf, record, text } from './readers';

const read = object<InstalledApp>(
  {
    id: text,
    status: oneOf(INSTALLED_APP_STATUSES),
    appId: text,
    appName: text,
    installedById: text,
    installedByName: text,
    version: number,
    permissions: listOf(text),
    askedFor: listOf(text),
    settings: record,
    requests: number,
    installedAt: moment,
  },
  {
    lastUsedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readInstalledApp(value: unknown): InstalledApp | undefined {
  return read(value);
}
