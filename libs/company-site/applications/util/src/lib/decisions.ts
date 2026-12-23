import type {
  JobApplication,
  JobApplicationStatus,
} from '@marketplace/entities/job-application/model';
import { nextJobApplicationStatuses } from '@marketplace/entities/job-application/model';

/** Why somebody doesn't get the job, and what they read. */
export interface ReasonToSayNo {
  readonly value: string;
  readonly label: string;
  readonly words: string;
}

/** Honest ones. A reason people can do something with is worth more than a kind one. */
export const REASONS_TO_SAY_NO: readonly ReasonToSayNo[] = [
  {
    value: 'Somebody with more experience',
    label: 'Somebody with more experience',
    words:
      'Thank you for the time you took. We chose somebody who has done this for longer. What you wrote was clear and good to read, so please look at our other jobs too.',
  },
  {
    value: 'Something is missing that we need',
    label: 'Something is missing that we need',
    words:
      'Thank you for the time you took. This job needs something from the first day that we didn’t find in what you sent. If we missed it, write to us, and we look again.',
  },
  {
    value: 'Time or place don’t fit',
    label: 'Time or place don’t fit',
    words:
      'Thank you for the time you took. We would have liked to work with you, but the hours or the place of this job can’t be changed.',
  },
  {
    value: 'The job is taken',
    label: 'The job is taken',
    words:
      'Thank you for the time you took. Somebody else was quicker, and the job is taken. That says nothing about you.',
  },
];

const LABELS: Readonly<Partial<Record<JobApplicationStatus, string>>> = {
  screening: 'Read it',
  interview: 'Invite',
  offer: 'Make an offer',
  hired: 'They said yes',
  rejected: 'Say no',
  withdrawn: 'They changed their mind',
};

export interface HiringChoice {
  readonly value: JobApplicationStatus;
  readonly label: string;
  readonly variant?: 'primary' | 'secondary' | 'ghost';
  readonly reasons?: readonly ReasonToSayNo[];
}

/** What can be decided now. The way forward stands out, and saying no takes a reason. */
export function hiringChoices(
  application: Pick<JobApplication, 'status'>,
): readonly HiringChoice[] {
  return nextJobApplicationStatuses(application).map((value, index) => ({
    value,
    label:
      application.status === 'rejected' && value === 'screening'
        ? 'Look at it again'
        : (LABELS[value] ?? value),
    variant:
      index === 0 ? 'primary' : value === 'withdrawn' ? 'ghost' : 'secondary',
    reasons: value === 'rejected' ? REASONS_TO_SAY_NO : undefined,
  }));
}

/** An email that is ready to send: the applicant has no account to write to. */
export function emailTo(
  { email, name }: Pick<JobApplication, 'email' | 'name'>,
  subject: string,
  words = '',
): string {
  const [first] = name.split(' ');
  const text = words && `${first},\n\n${words}`;
  const parts = Object.entries({ subject, body: text })
    .filter(([, part]) => part)
    .map(([key, part]) => `${key}=${encodeURIComponent(part)}`);
  return `mailto:${email}?${parts.join('&')}`;
}
