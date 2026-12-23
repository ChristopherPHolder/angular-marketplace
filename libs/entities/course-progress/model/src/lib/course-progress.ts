import type { CourseProgressStatus } from './course-progress-options';

/** One progress in a course, whichever source it comes from. */
export interface CourseProgress {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CourseProgressStatus;
  readonly courseId: string;
  readonly courseName: string;
  readonly userId: string;
  readonly userName: string;
  readonly lessonsDone: number;
  readonly lessons: number;
  /** From 0 to 100. */
  readonly score?: number;
  /** In minutes. */
  readonly minutesSpent: number;
  readonly startedAt: string;
  readonly seenAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CourseProgressDraft = Omit<
  CourseProgress,
  'id' | 'courseName' | 'userName' | 'startedAt' | 'seenAt' | 'status'
> & {
  /** Without it, a new one starts as `started`. */
  readonly status?: CourseProgressStatus;
};
