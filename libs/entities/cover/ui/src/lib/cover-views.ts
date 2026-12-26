import { KindViews } from '@marketplace/core/kinds/util';
import { Cover, COVER_KIND } from '@marketplace/entities/cover/model';
import { CoverHighlight } from './cover-highlight/cover-highlight';

/** What only covers have, for the views and pages that all kinds share. */
export const COVER_VIEWS: KindViews<Cover> = {
  kind: COVER_KIND,
  highlight: CoverHighlight,
};
