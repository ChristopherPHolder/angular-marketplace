import { describeKind } from '@marketplace/core/kinds/util';

import type { Item } from './item';
import { ITEM_KIND_OPTIONS, ITEM_STATUSES } from './item-options';

/** Everything the shared views, pages, stores and sources know about items. */
export const ITEM_KIND = describeKind<Item>({
  name: 'item',
  plural: 'items',
  label: 'Item',
  labelMany: 'Items',
  icon: 'package',
  title: 'name',
  sort: 'name',
  search: ['name', 'number', 'barcode', 'brand', 'categoryName'],
  statuses: ITEM_STATUSES,
  way: ['draft', 'review', 'approved'],
  look: {
    image: 'pictures',
    subtitle: 'number',
    amount: 'price',
    facts: ['price', 'categoryName', 'brand', 'completeness'],
    text: 'description',
    moment: 'updatedAt',
    highlighted: ['price', 'missing', 'completeness'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    { name: 'number', label: 'Item number', kind: 'text' },
    { name: 'barcode', label: 'Barcode', kind: 'text', optional: true },
    { name: 'kind', label: 'Kind', kind: 'choice', options: ITEM_KIND_OPTIONS },
    { name: 'brand', label: 'Brand', kind: 'text', optional: true },
    {
      name: 'description',
      label: 'Description',
      kind: 'long-text',
      optional: true,
    },
    {
      name: 'categoryId',
      label: 'Category',
      kind: 'reference',
      to: 'category',
      nameField: 'categoryName',
      home: 'discovery/categories/category',
    },
    { name: 'pictures', label: 'Pictures', kind: 'pictures' },
    { name: 'price', label: 'Price', kind: 'money' },
    {
      name: 'weight',
      label: 'Weight',
      kind: 'number',
      optional: true,
      unit: 'gram',
    },
    { name: 'missing', label: 'Still missing', kind: 'list', system: true },
    {
      name: 'completeness',
      label: 'Complete',
      kind: 'percentage',
      system: true,
    },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
  ],
});
