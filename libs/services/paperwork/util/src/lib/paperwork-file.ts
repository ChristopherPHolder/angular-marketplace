import { Day } from '@marketplace/toolkit/dates';
import { PaperworkJob, paperworkJob } from './paperwork';
import { addWorkingDays } from './working-days';

/** How far the office is with what somebody ordered. */
export interface PaperworkFile {
  /** The id of a job. */
  readonly job: string;
  /** What somebody gave us already, as the job calls it. */
  readonly handedIn: readonly HandedIn[];
}

export interface HandedIn {
  readonly paper: string;
  /** The name of the file they chose. */
  readonly file: string;
  readonly day: Day;
}

export interface PaperworkProgress {
  readonly job: PaperworkJob;
  readonly missing: readonly string[];
  /** Only once we have everything: an office starts with a full folder. */
  readonly readyOn: Day | undefined;
}

export function progressOf({
  job,
  handedIn,
}: PaperworkFile): PaperworkProgress {
  const known = paperworkJob(job);
  const missing = known.needs.filter(
    (need) => !handedIn.some(({ paper }) => paper === need),
  );
  const last = handedIn
    .map(({ day }) => day)
    .toSorted()
    .at(-1);
  return {
    job: known,
    missing,
    readyOn:
      missing.length || !last ? undefined : addWorkingDays(last, known.days),
  };
}
