import { TestBed } from '@angular/core/testing';
import { CourseRepository } from '@marketplace/entities/course/data-access';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import { PathsStore } from '@marketplace/learning/paths/data-access';
import { providePathsFakes } from './provide-paths-fakes';

describe(providePathsFakes, () => {
  it('starts with a few courses', async () => {
    TestBed.configureTestingModule({ providers: [providePathsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PathsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePathsFakes({ courses: [courseMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(CourseRepositoryFake).getCourses()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePathsFakes()] });
    TestBed.inject(CourseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CourseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
