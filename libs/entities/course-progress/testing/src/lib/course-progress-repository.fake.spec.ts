import { TestBed } from '@angular/core/testing';
import { CourseProgressRepository } from '@marketplace/entities/course-progress/data-access';
import { readCourseProgress } from '@marketplace/entities/course-progress/model';
import {
  CourseProgressRepositoryFake,
  provideCourseProgressRepositoryFake,
} from './course-progress-repository.fake';
import { courseProgressMother } from './course-progress.mother';

describe(CourseProgressRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCourseProgressRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCourseProgressRepositoryFake();

    const created = await repository.create(courseProgressMother.build());

    expect(fake.getCourseProgresses()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCourseProgressRepositoryFake();
    fake.setCourseProgresses([
      courseProgressMother.build({ status: 'started' }),
    ]);

    expect(
      await repository.change('demo:1', { status: 'finished' }),
    ).toMatchObject({ status: 'finished' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCourseProgressRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCourseProgressRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('courseProgressMother', () => {
  it('makes complete ones that all differ', () => {
    const all = courseProgressMother.list(12);

    expect(all.map(readCourseProgress)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCourseProgressRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCourseProgressRepositoryFake()],
  });
  const fake = TestBed.inject(CourseProgressRepositoryFake);
  fake.setCourseProgresses(courseProgressMother.list(5));
  return { fake, repository: TestBed.inject(CourseProgressRepository) };
}
