import {
  InstalledAppLoader,
  InstalledAppRepository,
} from '@marketplace/entities/installed-app/data-access';
import {
  INSTALLED_APP_STATUSES,
  InstalledApp,
  installedAppTitle,
} from '@marketplace/entities/installed-app/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load installed apps, and what is worth knowing about each. */
export const installedAppData = recordData<InstalledApp>({
  loader: InstalledAppLoader,
  repository: InstalledAppRepository,
  label: 'Installed app',
  failed: 'We couldn’t load the installed apps',
  titleOf: installedAppTitle,
  sort: 'installedAt',
  statuses: INSTALLED_APP_STATUSES,
  choices: { status: INSTALLED_APP_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'installedAt', label: 'Installed', kind: 'date' },
    { name: 'version', label: 'Version', kind: 'number' },
  ],
});
