import { TestBed } from '@angular/core/testing';
import { CourseProgressRepository } from '@marketplace/entities/course-progress/data-access';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
} from '@marketplace/entities/course-progress/testing';
import { LessonsStore } from '@marketplace/learning/lessons/data-access';
import { provideLessonsFakes } from './provide-lessons-fakes';

describe(provideLessonsFakes, () => {
  it('starts with a few progress in courses', async () => {
    TestBed.configureTestingModule({ providers: [provideLessonsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LessonsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLessonsFakes({
          courseProgresses: [courseProgressMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CourseProgressRepositoryFake).getCourseProgresses(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLessonsFakes()] });
    TestBed.inject(CourseProgressRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CourseProgressRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
