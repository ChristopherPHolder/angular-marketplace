import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const MEDIA_ASSET_STATUSES = [
  {
    value: 'processing',
    label: 'Processing',
    tone: 'neutral',
    next: ['ready', 'rejected'],
    isOpen: true,
  },
  {
    value: 'ready',
    label: 'Ready',
    tone: 'success',
    next: ['archived'],
    step: 'Ready for pickup',
  },
  {
    value: 'rejected',
    label: 'Rejected',
    tone: 'danger',
    next: ['archived'],
    step: 'Reject',
    isFinal: true,
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['ready'],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type MediaAssetStatus = ChoiceIn<typeof MEDIA_ASSET_STATUSES>;

export const MEDIA_ASSET_KIND_OPTIONS = [
  { value: 'image', label: 'Image', tone: 'primary' },
  { value: 'video', label: 'Video', tone: 'neutral' },
  { value: 'document', label: 'Document', tone: 'neutral' },
  { value: 'audio', label: 'Audio', tone: 'neutral' },
  { value: 'model', label: '3D model', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type MediaAssetKind = ChoiceIn<typeof MEDIA_ASSET_KIND_OPTIONS>;
