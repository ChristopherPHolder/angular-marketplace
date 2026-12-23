import {
  AppCard,
  AppHighlight,
  AppInspector,
  AppLabel,
  AppRow,
  AppTile,
  AppWays,
} from '@marketplace/entities/app/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws apps. */
export const appViews: RecordViews = {
  input: 'app',
  inputs: 'apps',
  ways: AppWays,
  row: AppRow,
  card: AppCard,
  label: AppLabel,
  inspector: AppInspector,
  looks: [AppLabel, AppHighlight, AppCard, AppTile],
};
