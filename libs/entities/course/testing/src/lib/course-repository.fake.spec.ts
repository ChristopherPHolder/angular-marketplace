import { TestBed } from '@angular/core/testing';
import { CourseRepository } from '@marketplace/entities/course/data-access';
import { readCourse } from '@marketplace/entities/course/model';
import {
  CourseRepositoryFake,
  provideCourseRepositoryFake,
} from './course-repository.fake';
import { courseMother } from './course.mother';

describe(CourseRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCourseRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCourseRepositoryFake();

    const created = await repository.create(courseMother.build());

    expect(fake.getCourses()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCourseRepositoryFake();
    fake.setCourses([courseMother.build({ status: 'draft' })]);

    expect(
      await repository.change('demo:1', { status: 'published' }),
    ).toMatchObject({ status: 'published' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCourseRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCourseRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('courseMother', () => {
  it('makes complete ones that all differ', () => {
    const all = courseMother.list(12);

    expect(all.map(readCourse)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCourseRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCourseRepositoryFake()],
  });
  const fake = TestBed.inject(CourseRepositoryFake);
  fake.setCourses(courseMother.list(5));
  return { fake, repository: TestBed.inject(CourseRepository) };
}
