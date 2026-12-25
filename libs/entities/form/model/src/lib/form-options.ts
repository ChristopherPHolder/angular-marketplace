import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const FORM_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['open', 'archived'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'open',
    label: 'Open',
    tone: 'success',
    next: ['closed'],
    step: 'Open again',
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: ['open', 'archived'],
    step: 'Close',
    isFinal: true,
  },
  {
    value: 'archived',
    label: 'Archived',
    tone: 'neutral',
    next: ['draft'],
    step: 'Archive',
  },
] as const satisfies readonly KindStatus[];

export type FormStatus = ChoiceIn<typeof FORM_STATUSES>;

export const FORM_KIND_OPTIONS = [
  { value: 'form', label: 'Form', tone: 'primary' },
  { value: 'survey', label: 'Survey', tone: 'success' },
  { value: 'poll', label: 'Poll', tone: 'neutral' },
  { value: 'content-type', label: 'Content type', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type FormKind = ChoiceIn<typeof FORM_KIND_OPTIONS>;
