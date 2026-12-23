/** One of a few answers. The label is in English, for the `text` pipe. */
export interface JobApplicationOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type JobApplicationStatus =
  | 'new'
  | 'screening'
  | 'interview'
  | 'offer'
  | 'hired'
  | 'rejected'
  | 'withdrawn';

/** In the order things usually go. */
export const JOB_APPLICATION_STATUSES: readonly JobApplicationOption<JobApplicationStatus>[] =
  [
    { value: 'new', label: 'New', tone: 'primary' },
    { value: 'screening', label: 'Being read', tone: 'warning' },
    { value: 'interview', label: 'Interview', tone: 'warning' },
    { value: 'offer', label: 'Offer made', tone: 'success' },
    { value: 'hired', label: 'Hired', tone: 'success' },
    { value: 'rejected', label: 'Said no', tone: 'neutral' },
    { value: 'withdrawn', label: 'Changed their mind', tone: 'neutral' },
  ];

export type JobApplicationSource = 'site' | 'friend' | 'job-board' | 'fair';

export const JOB_APPLICATION_SOURCE_OPTIONS: readonly JobApplicationOption<JobApplicationSource>[] =
  [
    { value: 'site', label: 'Our site', tone: 'primary' },
    { value: 'friend', label: 'Somebody who works here', tone: 'success' },
    { value: 'job-board', label: 'A job board', tone: 'neutral' },
    { value: 'fair', label: 'A fair', tone: 'neutral' },
  ];

export type ApplicationInterviewKind = 'phone' | 'video' | 'visit' | 'trial';

export const APPLICATION_INTERVIEW_KIND_OPTIONS: readonly JobApplicationOption<ApplicationInterviewKind>[] =
  [
    { value: 'phone', label: 'By phone', tone: 'neutral' },
    { value: 'video', label: 'Video call', tone: 'neutral' },
    { value: 'visit', label: 'With us', tone: 'neutral' },
    { value: 'trial', label: 'A day of trying it', tone: 'neutral' },
  ];

/** How to show an answer: `jobApplicationOption(JOB_APPLICATION_STATUSES, jobApplication.status)`. */
export function jobApplicationOption<Value extends string>(
  options: readonly JobApplicationOption<Value>[],
  value: Value,
): JobApplicationOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
