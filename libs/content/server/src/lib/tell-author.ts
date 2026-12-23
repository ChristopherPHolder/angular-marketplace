import { Article } from '@marketplace/entities/article/model';
import { ChangeListener } from '@marketplace/server/plugins';

/** Whoever wrote it hears that others can read it now, unless they did it themselves. */
export const tellAuthor: ChangeListener = async (
  { kind, item, before, by },
  { people },
) => {
  if (kind !== 'article') return;
  const { title, status, authorId } = item as unknown as Article;
  if (status === before?.['status'] || by.user?.id === authorId) return;
  const isBack = before?.['status'] === 'scheduled' && status === 'draft';
  if (status !== 'published' && !isBack) return;
  await people.tell(authorId, {
    topic: 'article.published',
    text: isBack
      ? '“{title}” didn’t go online: nobody has approved it yet'
      : '“{title}” is online',
    values: { title },
    tone: isBack ? 'warning' : 'success',
  });
};
