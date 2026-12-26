import { KindViews } from '@marketplace/core/kinds/util';
import { Release, RELEASE_KIND } from '@marketplace/entities/release/model';
import { ReleaseHighlight } from './release-highlight/release-highlight';

/** What only releases have, for the views and pages that all kinds share. */
export const RELEASE_VIEWS: KindViews<Release> = {
  kind: RELEASE_KIND,
  highlight: ReleaseHighlight,
};
