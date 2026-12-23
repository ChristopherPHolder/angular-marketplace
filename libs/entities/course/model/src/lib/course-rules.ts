import type { Course } from './course';
import type { CourseStatus } from './course-options';

/** What to call one, in a list or a page title. */
export function courseTitle(course: Course): string {
  return course.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CourseStatus, readonly CourseStatus[]>> = {
  draft: ['published', 'archived'],
  published: ['archived'],
  archived: ['published'],
};

const OPEN: readonly CourseStatus[] = ['draft'];

export function nextCourseStatuses({
  status,
}: Pick<Course, 'status'>): readonly CourseStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCourseBecome(
  { status }: Pick<Course, 'status'>,
  next: CourseStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCourseOpen({ status }: Pick<Course, 'status'>): boolean {
  return OPEN.includes(status);
}

export function courseMinutes({ lessons }: Pick<Course, 'lessons'>): number {
  return lessons.reduce((total, { minutes }) => total + minutes, 0);
}

export function courseProblem({
  status,
  lessons,
}: Pick<Course, 'status' | 'lessons'>): string | undefined {
  return status === 'published' && !lessons.length
    ? 'Add a lesson before you publish'
    : undefined;
}
