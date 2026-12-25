import { describeKind } from '@marketplace/core/kinds/util';

import type { Category } from './category';
import { CATEGORY_STATUSES } from './category-options';

/** Everything the shared views, pages, stores and sources know about categories. */
export const CATEGORY_KIND = describeKind<Category>({
  name: 'category',
  plural: 'categories',
  label: 'Category',
  labelMany: 'Categories',
  icon: 'grid',
  title: 'name',
  sort: 'position',
  search: ['name', 'description', 'path'],
  statuses: CATEGORY_STATUSES,
  look: {
    image: 'picture',
    facts: ['listings', 'parentName'],
    text: 'description',
    words: { name: 'description' },
    highlighted: ['parentName', 'listings'],
    usual: 'visible',
  },
  home: 'discovery/categories/category',
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'path', label: 'In the address', kind: 'text', isInternal: true },
    {
      name: 'parentId',
      label: 'Part of',
      kind: 'reference',
      optional: true,
      to: 'category',
      nameField: 'parentName',
      home: 'discovery/categories/category',
      isInternal: true,
    },
    {
      name: 'marketId',
      label: 'Market',
      kind: 'reference',
      system: true,
      to: 'market',
      nameField: 'marketName',
      isInternal: true,
    },
    {
      name: 'description',
      label: 'Description',
      kind: 'long-text',
      optional: true,
    },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    { name: 'types', label: 'What it holds', kind: 'list', isInternal: true },
    { name: 'position', label: 'Position', kind: 'number', isInternal: true },
    { name: 'listings', label: 'Listings', kind: 'number', system: true },
    {
      name: 'featured',
      label: 'On the home page',
      kind: 'flag',
      isInternal: true,
    },
  ],
});
