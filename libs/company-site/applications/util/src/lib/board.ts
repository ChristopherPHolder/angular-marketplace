import {
  JOB_APPLICATION_STATUSES,
  JobApplication,
  JobApplicationStatus,
  isAnswerLate,
} from '@marketplace/entities/job-application/model';

/** The way to a contract. Who said no or got a no isn't on the board any more. */
export const ON_THE_BOARD: readonly JobApplicationStatus[] = [
  'new',
  'screening',
  'interview',
  'offer',
  'hired',
];

type Card = Pick<JobApplication, 'status' | 'updatedAt'>;

export interface BoardColumn<One extends Card = JobApplication> {
  readonly id: JobApplicationStatus;
  /** In English, for the `text` pipe. */
  readonly label: string;
  readonly cards: readonly One[];
}

/** Everybody where they stand. In every column, whoever has waited longest comes first. */
export function boardOf<One extends Card>(
  applications: readonly One[],
): readonly BoardColumn<One>[] {
  return ON_THE_BOARD.map((id) => ({
    id,
    label:
      JOB_APPLICATION_STATUSES.find(({ value }) => value === id)?.label ?? id,
    cards: applications
      .filter(({ status }) => status === id)
      .sort((one, other) => one.updatedAt.localeCompare(other.updatedAt)),
  }));
}

/** How many wait for an answer for longer than anybody should. */
export function countLate(applications: readonly Card[]): number {
  return applications.filter((application) => isAnswerLate(application)).length;
}
