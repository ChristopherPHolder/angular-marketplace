import { readCourse } from './read-course';
import { courseWords, selectCourses } from './select-courses';
import type { Course } from './course';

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

describe(readCourse, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCourse({ ...course, surprise: true })).toEqual(course);
  });

  it('refuses it without title', () => {
    expect(readCourse({ ...course, title: undefined })).toBeUndefined();
    expect(readCourse({ ...course, status: 'made-up' })).toBeUndefined();
    expect(readCourse('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCourse({ ...course, cover: Symbol() })).toEqual(course);
  });
});

describe(selectCourses, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...course, id: `demo:${id}` }));
    const all = [course, ...others];

    expect(courseWords(course)).toContain('Good pictures of goods');
    expect(
      selectCourses(all, { text: 'good', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCourses(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectCourses(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
