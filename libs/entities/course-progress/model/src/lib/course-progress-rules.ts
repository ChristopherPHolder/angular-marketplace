import type { CourseProgress } from './course-progress';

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
