import { Article, publishArticle } from '@marketplace/entities/article/model';
import { APPROVALS, isDue } from '@marketplace/content/articles/util';
import { AreaMarket } from '@marketplace/server/plugins';

/**
 * Puts online what somebody planned for now. What nobody approved, such as when
 * the market only asks for approvals since yesterday, is a draft again.
 */
export async function publishDue(
  { configuration, data }: AreaMarket,
  now: number,
  report: (error: unknown, id: string) => void,
): Promise<void> {
  const asks = configuration.modules.includes(APPROVALS);
  const planned = await data.all('article', {
    filters: { status: 'scheduled' },
  });
  for (const item of planned) {
    const article = item as unknown as Article;
    if (!isDue(article, now)) continue;
    const isFine = !asks || article.stage === 'approved';
    const changes = isFine ? publishArticle(article) : { status: 'draft' };
    try {
      // Nobody did it, so it says so in the history.
      await data.change('article', article.id, { ...changes }, {});
    } catch (error) {
      // The others are still due.
      report(error, article.id);
    }
  }
}
