import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const DOCUMENT_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['review', 'final'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'review',
    label: 'In review',
    tone: 'warning',
    next: ['final', 'draft'],
    isOpen: true,
    step: 'Send for review',
  },
  {
    value: 'final',
    label: 'Final',
    tone: 'success',
    next: ['expired', 'archived'],
    step: 'Make final',
  },
  {
    value: 'expired',
    label: 'Expired',
    tone: 'danger',
    next: ['final', 'archived'],
    isOpen: true,
    step: 'Mark as expired',
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['deleted'],
    step: 'Archive',
  },
  { value: 'deleted', label: 'Deleted', tone: 'neutral', next: [] },
] as const satisfies readonly KindStatus[];

export type DocumentStatus = ChoiceIn<typeof DOCUMENT_STATUSES>;

export const DOCUMENT_KIND_OPTIONS = [
  { value: 'contract', label: 'Contract', tone: 'primary' },
  { value: 'certificate', label: 'Certificate', tone: 'success' },
  { value: 'policy', label: 'Policy', tone: 'warning' },
  { value: 'handbook', label: 'Handbook page', tone: 'neutral' },
  { value: 'record', label: 'Record', tone: 'neutral' },
  { value: 'report', label: 'Report', tone: 'primary' },
] as const satisfies readonly KindChoice[];

export type DocumentKind = ChoiceIn<typeof DOCUMENT_KIND_OPTIONS>;

export const DOCUMENT_VISIBILITY_OPTIONS = [
  { value: 'certain', label: 'Only certain people', tone: 'danger' },
  { value: 'company', label: 'Everybody who works here', tone: 'warning' },
  { value: 'signed-in', label: 'Everybody with an account', tone: 'primary' },
  { value: 'everyone', label: 'Everyone', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type DocumentVisibility = ChoiceIn<typeof DOCUMENT_VISIBILITY_OPTIONS>;

export const DOCUMENT_ABOUT_KIND_OPTIONS = [
  { value: 'item', label: 'Item', tone: 'neutral' },
  { value: 'company', label: 'Company', tone: 'neutral' },
  { value: 'user', label: 'Person', tone: 'neutral' },
  { value: 'store', label: 'Store', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type DocumentAboutKind = ChoiceIn<typeof DOCUMENT_ABOUT_KIND_OPTIONS>;
