import type { Course } from './course';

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
