import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const STORAGE_PLACE_STATUSES = [
  {
    value: 'open',
    label: 'In use',
    tone: 'success',
    next: ['blocked', 'closed'],
    step: 'Open again',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    tone: 'warning',
    next: ['open', 'closed'],
    isOpen: true,
    step: 'Block',
    isFinal: true,
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: ['open'],
    step: 'Close',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type StoragePlaceStatus = ChoiceIn<typeof STORAGE_PLACE_STATUSES>;

export const STORAGE_PLACE_ZONE_OPTIONS = [
  { value: 'shelf', label: 'Shelves', tone: 'primary' },
  { value: 'bulk', label: 'Large goods', tone: 'neutral' },
  { value: 'cold', label: 'Cold room', tone: 'neutral' },
  { value: 'locked', label: 'Locked room', tone: 'warning' },
  { value: 'goods-in', label: 'Goods in', tone: 'success' },
  { value: 'dispatch', label: 'Dispatch', tone: 'success' },
  { value: 'returns', label: 'Returns', tone: 'neutral' },
  { value: 'shop', label: 'Shop floor', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type StoragePlaceZone = ChoiceIn<typeof STORAGE_PLACE_ZONE_OPTIONS>;
