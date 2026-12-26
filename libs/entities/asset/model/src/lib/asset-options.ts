import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const ASSET_STATUSES = [
  {
    value: 'available',
    label: 'Available',
    tone: 'success',
    next: ['out', 'workshop', 'retired'],
    isOpen: true,
    step: 'Make available',
  },
  {
    value: 'out',
    label: 'Lent out',
    tone: 'primary',
    next: ['available', 'workshop'],
    isOpen: true,
  },
  {
    value: 'workshop',
    label: 'In the workshop',
    tone: 'warning',
    next: ['available', 'retired'],
    isOpen: true,
    step: 'Send to the workshop',
  },
  {
    value: 'retired',
    label: 'Retired',
    tone: 'neutral',
    next: [],
    step: 'Retire',
  },
] as const satisfies readonly KindStatus[];

export type AssetStatus = ChoiceIn<typeof ASSET_STATUSES>;

export const ASSET_KIND_OPTIONS = [
  { value: 'tool', label: 'Tool', tone: 'primary' },
  { value: 'transport', label: 'Transport', tone: 'neutral' },
  { value: 'event', label: 'For events', tone: 'success' },
  { value: 'home', label: 'For the home', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type AssetKind = ChoiceIn<typeof ASSET_KIND_OPTIONS>;

export const ASSET_CONDITION_OPTIONS = [
  { value: 'new', label: 'Like new', tone: 'success' },
  { value: 'good', label: 'Good', tone: 'neutral' },
  { value: 'worn', label: 'Worn', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type AssetCondition = ChoiceIn<typeof ASSET_CONDITION_OPTIONS>;
