import { KindViews } from '@marketplace/core/kinds/util';
import {
  LiveShow,
  LIVE_SHOW_KIND,
} from '@marketplace/entities/live-show/model';
import { LiveShowHighlight } from './live-show-highlight/live-show-highlight';

/** What only live shows have, for the views and pages that all kinds share. */
export const LIVE_SHOW_VIEWS: KindViews<LiveShow> = {
  kind: LIVE_SHOW_KIND,
  highlight: LiveShowHighlight,
};
