import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SEGMENT_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['active', 'archived'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'active',
    label: 'In use',
    tone: 'success',
    next: ['paused', 'archived'],
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['active', 'archived'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: [],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type SegmentStatus = ChoiceIn<typeof SEGMENT_STATUSES>;

export const SEGMENT_MATCH_OPTIONS = [
  { value: 'all', label: 'Whoever meets all conditions', tone: 'primary' },
  { value: 'any', label: 'Whoever meets one condition', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type SegmentMatch = ChoiceIn<typeof SEGMENT_MATCH_OPTIONS>;
