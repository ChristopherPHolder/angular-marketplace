import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_COURSES } from '@marketplace/sources/made-up/world';
import type { CourseProgress } from '@marketplace/entities/course-progress/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CourseProgressRecord = Omit<
  CourseProgress,
  'courseName' | 'userName'
>;

/** Progress in courses on the first day, the same ones every time the server starts. */
export function makeCourseProgresses(
  demo: DemoStart,
  chance: Chance,
): readonly CourseProgressRecord[] {
  return count(150, (number) => {
    const course = WORLD_COURSES[number % WORLD_COURSES.length];
    const status = chance.weighted({ started: 5, finished: 4, stopped: 1 });
    const lessons = chance.between(4, 10);
    const lessonsDone =
      status === 'finished' ? lessons : chance.between(0, lessons - 1);
    const started = chance.between(20, 200);
    return {
      id: `demo:${number}`,
      status,
      courseId: course.id,
      userId: demo.world.people[(number * 7) % 70].id,
      lessons,
      lessonsDone,
      score: status === 'finished' ? chance.between(55, 100) : undefined,
      minutesSpent: lessonsDone * chance.between(6, 20),
      startedAt: demo.at(-started),
      seenAt: demo.at(-chance.between(0, 19)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
