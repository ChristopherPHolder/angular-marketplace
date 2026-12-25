import {
  between,
  daysFromStart,
  motherOf,
  pick,
} from '@marketplace/core/kinds/testing';
import type { CourseProgress } from '@marketplace/entities/course-progress/model';

/** Believable progress in courses, the same every time. In a list every one is different. */
export const courseProgressMother = motherOf<CourseProgress>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['finished', 'started', 'stopped'] as const, n),
  courseId: `demo:${(n % 7) + 1}`,
  courseName: pick(
    ['Good pictures of goods', 'Repairing bicycles', 'Spotting fakes'],
    n,
  ),
  userId: `demo:${(n % 7) + 1}`,
  userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  lessonsDone: between(0, 6, n),
  lessons: between(6, 12, n),
  score: n % 4 === 3 ? undefined : between(40, 100, n),
  minutesSpent: between(0, 300, n),
  startedAt: daysFromStart(between(-200, 0, n)),
  seenAt: daysFromStart(between(-30, 0, n)),
}));
