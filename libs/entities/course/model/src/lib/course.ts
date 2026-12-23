import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { CourseLevel, CourseStatus } from './course-options';

export interface CourseLesson {
  readonly title: string;
  /** In minutes. */
  readonly minutes: number;
}

/** One course, whichever source it comes from. */
export interface Course {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CourseStatus;
  readonly title: string;
  readonly summary: string;
  readonly userId: string;
  readonly userName: string;
  readonly cover?: Picture;
  readonly level: CourseLevel;
  readonly price: Money;
  readonly lessons: readonly CourseLesson[];
  readonly rating?: number;
  readonly learners: number;
  readonly publishedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CourseDraft = Omit<
  Course,
  'id' | 'userName' | 'rating' | 'learners' | 'publishedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: CourseStatus;
};
