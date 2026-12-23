import {
  InstalledAppCard,
  InstalledAppHighlight,
  InstalledAppInspector,
  InstalledAppLabel,
  InstalledAppRow,
  InstalledAppWays,
} from '@marketplace/entities/installed-app/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws installed apps. */
export const installedAppViews: RecordViews = {
  input: 'installedApp',
  inputs: 'installedApps',
  ways: InstalledAppWays,
  row: InstalledAppRow,
  card: InstalledAppCard,
  label: InstalledAppLabel,
  inspector: InstalledAppInspector,
  isReadOnly: true,
  looks: [InstalledAppLabel, InstalledAppHighlight, InstalledAppCard],
};
