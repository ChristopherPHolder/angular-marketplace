import { describeKind } from '@marketplace/core/kinds/util';

import type { StockMovement } from './stock-movement';
import {
  STOCK_MOVEMENT_KIND_OPTIONS,
  STOCK_MOVEMENT_STATUSES,
} from './stock-movement-options';

/** Everything the shared views, pages, stores and sources know about stock movements. */
export const STOCK_MOVEMENT_KIND = describeKind<StockMovement>({
  name: 'stock-movement',
  plural: 'stock-movements',
  label: 'Stock movement',
  labelMany: 'Stock movements',
  icon: 'truck',
  title: '{stockItemName}',
  sort: '-movedAt',
  search: ['stockItemName', 'byName', 'reason'],
  statuses: STOCK_MOVEMENT_STATUSES,
  look: {
    subtitle: 'byName',
    facts: ['kind', 'quantity', 'movedAt'],
    text: 'reason',
    moment: 'movedAt',
    highlighted: ['fromPlaceName', 'toPlaceName'],
  },
  fields: [
    {
      name: 'stockItemId',
      label: 'Stock',
      kind: 'reference',
      to: 'stock-item',
      nameField: 'stockItemName',
    },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: STOCK_MOVEMENT_KIND_OPTIONS,
    },
    { name: 'quantity', label: 'How many', kind: 'number' },
    {
      name: 'byId',
      label: 'Who did it',
      kind: 'reference',
      to: 'user',
      nameField: 'byName',
      isOwner: true,
    },
    {
      name: 'fromPlaceId',
      label: 'From',
      kind: 'reference',
      optional: true,
      to: 'storage-place',
      nameField: 'fromPlaceName',
    },
    {
      name: 'toPlaceId',
      label: 'To',
      kind: 'reference',
      optional: true,
      to: 'storage-place',
      nameField: 'toPlaceName',
    },
    { name: 'reason', label: 'Why', kind: 'long-text', optional: true },
    { name: 'movedAt', label: 'When', kind: 'date' },
  ],
});
