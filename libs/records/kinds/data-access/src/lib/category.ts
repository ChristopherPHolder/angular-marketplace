import {
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import {
  CATEGORY_STATUSES,
  Category,
  categoryTitle,
} from '@marketplace/entities/category/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load categories, and what is worth knowing about each. */
export const categoryData = recordData<Category>({
  loader: CategoryLoader,
  repository: CategoryRepository,
  label: 'Category',
  failed: 'We couldn’t load the categories',
  titleOf: categoryTitle,
  sort: 'position',
  statuses: CATEGORY_STATUSES,
  choices: { status: CATEGORY_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'listings', label: 'Listings', kind: 'number' },
    { name: 'featured', label: 'On the home page', kind: 'flag' },
  ],
});
