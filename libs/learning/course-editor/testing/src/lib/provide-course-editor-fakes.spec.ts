import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CourseRepository } from '@marketplace/entities/course/data-access';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import { CourseEditorStore } from '@marketplace/learning/course-editor/data-access';
import { provideCourseEditorFakes } from './provide-course-editor-fakes';

describe(provideCourseEditorFakes, () => {
  it('starts with a few courses', async () => {
    TestBed.configureTestingModule({
      providers: [provideCourseEditorFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CourseEditorStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCourseEditorFakes({
          courses: [courseMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CourseRepositoryFake).getCourses()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCourseEditorFakes()] });
    TestBed.inject(CourseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CourseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
