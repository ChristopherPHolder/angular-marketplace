import { Effect } from 'effect';
import { Article } from '@marketplace/entities/article/model';
import { Item } from '@marketplace/server/http';
import { AreaMarket, MarketChange } from '@marketplace/server/plugins';

/** Whoever wrote it hears that others can read it now, unless they did it themselves. */
export const tellAuthor = Effect.fn('tellAuthor')(function* (
  { kind, item, before, by }: MarketChange,
  { people }: AreaMarket,
) {
  if (kind !== 'article') return;
  const { id, title, status, authorId } = item as Item & Article;
  if (status === before?.['status'] || by.user?.id === authorId) return;
  const isBack = before?.['status'] === 'scheduled' && status === 'draft';
  if (status !== 'published' && !isBack) return;
  yield* people.tell(authorId, {
    topic: 'article.published',
    text: isBack
      ? '“{title}” didn’t go online: nobody has approved it yet'
      : '“{title}” is online',
    values: { title },
    tone: isBack ? 'warning' : 'success',
    link: `content/articles/article-editor/${id}`,
  });
});
