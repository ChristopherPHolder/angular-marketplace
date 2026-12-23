import { TestBed } from '@angular/core/testing';
import { CourseRepository } from '@marketplace/entities/course/data-access';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import { CatalogStore } from '@marketplace/learning/catalog/data-access';
import { provideCatalogFakes } from './provide-catalog-fakes';

describe(provideCatalogFakes, () => {
  it('starts with a few courses', async () => {
    TestBed.configureTestingModule({ providers: [provideCatalogFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CatalogStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCatalogFakes({
          courses: [courseMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CourseRepositoryFake).getCourses()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCatalogFakes()] });
    TestBed.inject(CourseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CourseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
