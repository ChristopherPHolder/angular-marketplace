import {
  CategoryCard,
  CategoryHighlight,
  CategoryInspector,
  CategoryLabel,
  CategoryRow,
  CategoryTile,
  CategoryWays,
} from '@marketplace/entities/category/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws categories. */
export const categoryViews: RecordViews = {
  input: 'category',
  inputs: 'categories',
  ways: CategoryWays,
  row: CategoryRow,
  card: CategoryCard,
  label: CategoryLabel,
  inspector: CategoryInspector,
  looks: [CategoryLabel, CategoryHighlight, CategoryCard, CategoryTile],
};
