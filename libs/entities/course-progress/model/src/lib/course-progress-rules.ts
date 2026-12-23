import type { CourseProgress } from './course-progress';
import type { CourseProgressStatus } from './course-progress-options';

/** What to call one, in a list or a page title. */
export function courseProgressTitle(courseProgress: CourseProgress): string {
  return `${courseProgress.courseName}: ${courseProgress.userName}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<CourseProgressStatus, readonly CourseProgressStatus[]>
> = {
  started: ['finished', 'stopped'],
  finished: [],
  stopped: ['started'],
};

const OPEN: readonly CourseProgressStatus[] = ['started'];

export function nextCourseProgressStatuses({
  status,
}: Pick<CourseProgress, 'status'>): readonly CourseProgressStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCourseProgressBecome(
  { status }: Pick<CourseProgress, 'status'>,
  next: CourseProgressStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCourseProgressOpen({
  status,
}: Pick<CourseProgress, 'status'>): boolean {
  return OPEN.includes(status);
}

/** From 0 to 100. */
export function courseProgressPercent({
  lessonsDone,
  lessons,
}: Pick<CourseProgress, 'lessonsDone' | 'lessons'>): number {
  return lessons > 0
    ? Math.round((Math.min(lessonsDone, lessons) / lessons) * 100)
    : 0;
}

export function courseProgressProblem({
  status,
  lessonsDone,
  lessons,
}: CourseProgress): string | undefined {
  if (lessonsDone > lessons) return 'There are not that many lessons';
  return status === 'finished' && lessonsDone < lessons
    ? 'There are lessons left'
    : undefined;
}
