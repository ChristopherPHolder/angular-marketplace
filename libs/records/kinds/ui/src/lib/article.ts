import {
  ArticleCard,
  ArticleHighlight,
  ArticleInspector,
  ArticleLabel,
  ArticleRow,
  ArticleTile,
  ArticleWays,
} from '@marketplace/entities/article/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws articles. */
export const articleViews: RecordViews = {
  input: 'article',
  inputs: 'articles',
  ways: ArticleWays,
  row: ArticleRow,
  card: ArticleCard,
  label: ArticleLabel,
  inspector: ArticleInspector,
  looks: [ArticleLabel, ArticleHighlight, ArticleCard, ArticleTile],
};
