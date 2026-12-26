import { KindViews } from '@marketplace/core/kinds/util';
import { App, APP_KIND } from '@marketplace/entities/app/model';
import { AppHighlight } from './app-highlight/app-highlight';

/** What only apps have, for the views and pages that all kinds share. */
export const APP_VIEWS: KindViews<App> = {
  kind: APP_KIND,
  highlight: AppHighlight,
};
