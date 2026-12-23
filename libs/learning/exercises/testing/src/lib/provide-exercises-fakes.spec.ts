import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CourseProgressRepository } from '@marketplace/entities/course-progress/data-access';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
} from '@marketplace/entities/course-progress/testing';
import { ExercisesStore } from '@marketplace/learning/exercises/data-access';
import { provideExercisesFakes } from './provide-exercises-fakes';

describe(provideExercisesFakes, () => {
  it('starts with a few progress in courses', async () => {
    TestBed.configureTestingModule({
      providers: [provideExercisesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ExercisesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideExercisesFakes({
          courseProgresses: [courseProgressMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CourseProgressRepositoryFake).getCourseProgresses(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideExercisesFakes()] });
    TestBed.inject(CourseProgressRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CourseProgressRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
