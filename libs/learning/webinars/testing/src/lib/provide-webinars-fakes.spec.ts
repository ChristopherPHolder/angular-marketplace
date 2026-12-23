import { TestBed } from '@angular/core/testing';
import { CourseRepository } from '@marketplace/entities/course/data-access';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import { WebinarsStore } from '@marketplace/learning/webinars/data-access';
import { provideWebinarsFakes } from './provide-webinars-fakes';

describe(provideWebinarsFakes, () => {
  it('starts with a few courses', async () => {
    TestBed.configureTestingModule({ providers: [provideWebinarsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(WebinarsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideWebinarsFakes({
          courses: [courseMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CourseRepositoryFake).getCourses()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideWebinarsFakes()] });
    TestBed.inject(CourseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CourseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
