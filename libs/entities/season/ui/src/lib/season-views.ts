import { KindViews } from '@marketplace/core/kinds/util';
import { Season, SEASON_KIND } from '@marketplace/entities/season/model';
import { SeasonHighlight } from './season-highlight/season-highlight';

/** What only season tickets have, for the views and pages that all kinds share. */
export const SEASON_VIEWS: KindViews<Season> = {
  kind: SEASON_KIND,
  highlight: SeasonHighlight,
};
