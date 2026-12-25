import { KindViews } from '@marketplace/core/kinds/util';
import { Category, CATEGORY_KIND } from '@marketplace/entities/category/model';
import { CategoryHighlight } from './category-highlight/category-highlight';

/** What only categories have, for the views and pages that all kinds share. */
export const CATEGORY_VIEWS: KindViews<Category> = {
  kind: CATEGORY_KIND,
  highlight: CategoryHighlight,
  hasWidgets: true,
};
