import { KindViews } from '@marketplace/core/kinds/util';
import { Guide, GUIDE_KIND } from '@marketplace/entities/guide/model';
import { GuideHighlight } from './guide-highlight/guide-highlight';
import { GuideFacts } from './guide-facts/guide-facts';
import { GuideStory } from './guide-story/guide-story';

/** What only guides have, for the views and pages that all kinds share. */
export const GUIDE_VIEWS: KindViews<Guide> = {
  kind: GUIDE_KIND,
  highlight: GuideHighlight,
  page: { facts: GuideFacts, story: GuideStory },
};
