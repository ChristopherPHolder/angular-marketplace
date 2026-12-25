import { Clock, Effect } from 'effect';
import { Article, publishArticle } from '@marketplace/entities/article/model';
import { APPROVALS, isDue } from '@marketplace/content/articles/util';
import { Item } from '@marketplace/server/http';
import { AreaMarket } from '@marketplace/server/plugins';

/**
 * Puts online what somebody planned for now. What nobody approved, such as when
 * the market only asks for approvals since yesterday, is a draft again.
 */
export const publishDue = Effect.fn('publishDue')(function* ({
  configuration,
  data,
}: AreaMarket) {
  const now = yield* Clock.currentTimeMillis;
  const asks = (yield* configuration).modules.includes(APPROVALS);
  const planned = yield* data.all('article', {
    filters: { status: 'scheduled' },
  });
  for (const item of planned) {
    const article = item as Item & Article;
    if (!isDue(article, now)) continue;
    const isFine = !asks || article.stage === 'approved';
    const changes = isFine ? publishArticle(article) : { status: 'draft' };
    // Nobody did it, so it says so in the history.
    yield* data.change('article', article.id, { ...changes }, {}).pipe(
      // The others are still due.
      Effect.catchCause((cause) =>
        Effect.logError(`Putting ${article.id} online`, cause),
      ),
    );
  }
});
