import { readCourseProgress } from './read-course-progress';
import {
  courseProgressWords,
  selectCourseProgresses,
} from './select-course-progresses';
import type { CourseProgress } from './course-progress';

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

describe(readCourseProgress, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCourseProgress({ ...courseProgress, surprise: true })).toEqual(
      courseProgress,
    );
  });

  it('refuses it without courseId', () => {
    expect(
      readCourseProgress({ ...courseProgress, courseId: undefined }),
    ).toBeUndefined();
    expect(
      readCourseProgress({ ...courseProgress, status: 'made-up' }),
    ).toBeUndefined();
    expect(readCourseProgress('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCourseProgress({ ...courseProgress, score: Symbol() })).toEqual(
      courseProgress,
    );
  });
});

describe(selectCourseProgresses, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...courseProgress,
      id: `demo:${id}`,
    }));
    const all = [courseProgress, ...others];

    expect(courseProgressWords(courseProgress)).toContain('Somebody');
    expect(
      selectCourseProgresses(all, {
        text: 'somebody',
        sort: '-id',
        pageSize: 3,
      }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectCourseProgresses(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectCourseProgresses(all, { text: 'zebra crossing' }).total).toBe(
      0,
    );
  });
});
