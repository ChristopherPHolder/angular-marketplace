import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_COURSES } from '@marketplace/sources/made-up/world';
import type { Course } from '@marketplace/entities/course/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CourseRecord = Omit<Course, 'userName'>;

const LESSONS = [
  'Before you start',
  'What you need',
  'The first try',
  'Common mistakes',
  'A harder case',
  'Looking back',
];

/** Courses on the first day, the same ones every time the server starts. */
export function makeCourses(
  demo: DemoStart,
  chance: Chance,
): readonly CourseRecord[] {
  return WORLD_COURSES.map(({ id, name }, index) => {
    const status = index % 6 === 5 ? 'draft' : 'published';
    return {
      id,
      title: name,
      status,
      summary: 'Short lessons with something to try at once.',
      userId: demo.world.people[(index * 3) % 30].id,
      level: chance.weighted({ everyone: 3, starter: 2, advanced: 1 }),
      price: demo.money(chance.between(0, 12) * 5),
      lessons: LESSONS.slice(0, chance.between(3, LESSONS.length)).map(
        (title) => ({ title, minutes: chance.between(4, 22) }),
      ),
      rating: status === 'published' ? chance.between(35, 50) / 10 : undefined,
      learners: status === 'published' ? chance.between(8, 600) : 0,
      publishedAt:
        status === 'published' ? demo.at(-chance.between(10, 400)) : undefined,
    };
  });
}
