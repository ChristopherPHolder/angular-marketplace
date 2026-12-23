import type { CourseProgress } from './course-progress';
import {
  canCourseProgressBecome,
  courseProgressPercent,
  courseProgressProblem,
  isCourseProgressOpen,
  nextCourseProgressStatuses,
} from './course-progress-rules';

const courseProgress: CourseProgress = {
  id: 'demo:1',
  status: 'started',
  courseId: 'demo:1',
  courseName: 'Somebody',
  userId: 'demo:1',
  userName: 'Somebody',
  lessonsDone: 0,
  lessons: 6,
  minutesSpent: 0,
  startedAt: '2026-03-09T12:00:00Z',
  seenAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<CourseProgress> = {}): CourseProgress => ({
  ...courseProgress,
  ...changes,
});

describe('the rules of a progress in a course', () => {
  it('goes from started only where it may', () => {
    const one = create({ status: 'started' });

    expect(nextCourseProgressStatuses(one)).toEqual(['finished', 'stopped']);
    expect(canCourseProgressBecome(one, 'finished')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCourseProgressOpen(create({ status: 'started' }))).toBe(true);
    expect(isCourseProgressOpen(create({ status: 'finished' }))).toBe(false);
  });

  it('says how far somebody is', () => {
    expect(courseProgressPercent(create({ lessonsDone: 3, lessons: 8 }))).toBe(
      38,
    );
  });

  it('is only finished after the last lesson', () => {
    expect(
      courseProgressProblem(
        create({ status: 'finished', lessonsDone: 3, lessons: 8 }),
      ),
    ).toBe('There are lessons left');
  });
});
