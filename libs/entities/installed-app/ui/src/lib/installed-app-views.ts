import { KindViews } from '@marketplace/core/kinds/util';
import {
  InstalledApp,
  INSTALLED_APP_KIND,
} from '@marketplace/entities/installed-app/model';
import { InstalledAppHighlight } from './installed-app-highlight/installed-app-highlight';

/** What only installed apps have, for the views and pages that all kinds share. */
export const INSTALLED_APP_VIEWS: KindViews<InstalledApp> = {
  kind: INSTALLED_APP_KIND,
  highlight: InstalledAppHighlight,
};
