import { KindViews } from '@marketplace/core/kinds/util';
import { Article, ARTICLE_KIND } from '@marketplace/entities/article/model';
import { ArticleHighlight } from './article-highlight/article-highlight';

/** What only articles have, for the views and pages that all kinds share. */
export const ARTICLE_VIEWS: KindViews<Article> = {
  kind: ARTICLE_KIND,
  highlight: ArticleHighlight,
};
