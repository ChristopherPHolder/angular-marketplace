import {
  between,
  daysFromStart,
  drawing,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Course } from '@marketplace/entities/course/model';

/** Believable courses, the same every time. In a list every one is different. */
export const courseMother = motherOf<Course>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['published', 'draft', 'archived'] as const, n),
  title: numbered(
    ['Good pictures of goods', 'Repairing bicycles', 'Spotting fakes'],
    n,
  ),
  summary: pick(
    [
      'Short lessons with something to try at once.',
      'What people with ten years of practice wish they had known.',
    ],
    n,
  ),
  userId: `demo:${(n % 7) + 1}`,
  userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  cover: n % 4 === 3 ? undefined : drawing(n),
  level: pick(['starter', 'advanced', 'everyone'] as const, n),
  price: euros(between(0, 120, n)),
  lessons: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    title: numbered(['Before you start', 'The first try'], n),
    minutes: between(3, 25, n),
  })),
  rating: n % 4 === 3 ? undefined : between(3, 5, n, 1),
  learners: between(0, 800, n),
  publishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-500, 0, n)),
}));
