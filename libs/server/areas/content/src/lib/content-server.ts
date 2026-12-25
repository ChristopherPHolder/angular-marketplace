import { Layer } from 'effect';
import {
  AreaPlugin,
  beforeChanges,
  lookAfterMarkets,
  onChanges,
} from '@marketplace/server/plugins';
import { checkArticle, checkGuide } from './check-article';
import { publishDue } from './publish-due';
import { tellAuthor } from './tell-author';

/** Keeps words offline until somebody may read them, and puts them online in time. */
export const contentServer: AreaPlugin = {
  area: 'content',
  layer: Layer.mergeAll(
    beforeChanges('article', checkArticle),
    beforeChanges('guide', checkGuide),
    onChanges(tellAuthor),
    // It looks again only after it is done, so a slow system can't make the
    // same article go online twice.
    lookAfterMarkets({
      every: '1 minute',
      what: 'articles to publish',
      look: publishDue,
    }),
  ),
};
