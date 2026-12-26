import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const JOB_APPLICATION_STATUSES = [
  {
    value: 'new',
    label: 'New',
    tone: 'primary',
    next: ['screening', 'rejected', 'withdrawn'],
    isOpen: true,
    step: 'Match again',
  },
  {
    value: 'screening',
    label: 'Being read',
    tone: 'warning',
    next: ['interview', 'rejected', 'withdrawn'],
    isOpen: true,
  },
  {
    value: 'interview',
    label: 'Interview',
    tone: 'warning',
    next: ['offer', 'screening', 'rejected', 'withdrawn'],
    isOpen: true,
  },
  {
    value: 'offer',
    label: 'Offer made',
    tone: 'success',
    next: ['hired', 'interview', 'rejected', 'withdrawn'],
    isOpen: true,
  },
  { value: 'hired', label: 'Hired', tone: 'success', next: [] },
  {
    value: 'rejected',
    label: 'Said no',
    tone: 'neutral',
    next: ['screening'],
    step: 'Reject',
    isFinal: true,
  },
  {
    value: 'withdrawn',
    label: 'Changed their mind',
    tone: 'neutral',
    next: [],
    step: 'Withdraw',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type JobApplicationStatus = ChoiceIn<typeof JOB_APPLICATION_STATUSES>;

export const JOB_APPLICATION_SOURCE_OPTIONS = [
  { value: 'site', label: 'Our site', tone: 'primary' },
  { value: 'friend', label: 'Somebody who works here', tone: 'success' },
  { value: 'job-board', label: 'A job board', tone: 'neutral' },
  { value: 'fair', label: 'A fair', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type JobApplicationSource = ChoiceIn<
  typeof JOB_APPLICATION_SOURCE_OPTIONS
>;

export const APPLICATION_INTERVIEW_KIND_OPTIONS = [
  { value: 'phone', label: 'By phone', tone: 'neutral' },
  { value: 'video', label: 'Video call', tone: 'neutral' },
  { value: 'visit', label: 'With us', tone: 'neutral' },
  { value: 'trial', label: 'A day of trying it', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ApplicationInterviewKind = ChoiceIn<
  typeof APPLICATION_INTERVIEW_KIND_OPTIONS
>;
