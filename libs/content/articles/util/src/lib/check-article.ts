import { ArticleIssue } from './article-issue';
import { checkLinks } from './check-links';
import { checkPictures } from './check-pictures';
import { SearchFields, checkSearch } from './check-search';
import { checkWords } from './check-words';

/** Everything that could be better about an article, what matters most first. */
export function checkArticle(article: SearchFields): readonly ArticleIssue[] {
  const all = [
    ...checkWords(article),
    ...checkPictures(article),
    ...checkLinks(article.body),
    ...checkSearch(article),
  ];
  return [
    ...all.filter(({ weight }) => weight === 'must'),
    ...all.filter(({ weight }) => weight !== 'must'),
  ];
}

/** From 0 to 100. What has to be done counts more than what would be nice. */
export function scoreOf(issues: readonly ArticleIssue[]): number {
  const lost = issues.reduce(
    (sum, { weight }) => sum + (weight === 'must' ? 25 : 7),
    0,
  );
  return Math.max(0, 100 - lost);
}
