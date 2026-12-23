import type { Course } from './course';
import {
  canCourseBecome,
  courseMinutes,
  courseProblem,
  isCourseOpen,
  nextCourseStatuses,
} from './course-rules';

const course: Course = {
  id: 'demo:1',
  status: 'draft',
  title: 'Good pictures of goods',
  summary: 'Short lessons with something to try at once.',
  userId: 'demo:1',
  userName: 'Somebody',
  level: 'starter',
  price: { amount: 0, currency: 'EUR' },
  lessons: [{ title: 'Before you start', minutes: 3 }],
  learners: 0,
};
const create = (changes: Partial<Course> = {}): Course => ({
  ...course,
  ...changes,
});

describe('the rules of a course', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextCourseStatuses(one)).toEqual(['published', 'archived']);
    expect(canCourseBecome(one, 'published')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCourseOpen(create({ status: 'draft' }))).toBe(true);
    expect(isCourseOpen(create({ status: 'published' }))).toBe(false);
  });

  it('adds up its lessons', () => {
    expect(
      courseMinutes(
        create({
          lessons: [
            { title: 'One', minutes: 5 },
            { title: 'Two', minutes: 7 },
          ],
        }),
      ),
    ).toBe(12);
  });

  it('is not published empty', () => {
    expect(courseProblem(create({ status: 'published', lessons: [] }))).toBe(
      'Add a lesson before you publish',
    );
  });
});
