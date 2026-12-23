import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CourseRepository } from '@marketplace/entities/course/data-access';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import { AcademyStore } from '@marketplace/seller-success/academy/data-access';
import { provideAcademyFakes } from './provide-academy-fakes';

describe(provideAcademyFakes, () => {
  it('starts with a few courses', async () => {
    TestBed.configureTestingModule({
      providers: [provideAcademyFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AcademyStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAcademyFakes({
          courses: [courseMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CourseRepositoryFake).getCourses()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAcademyFakes()] });
    TestBed.inject(CourseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CourseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
