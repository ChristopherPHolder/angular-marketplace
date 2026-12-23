import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
  provideCourseProgressRepositoryFake,
} from '@marketplace/entities/course-progress/testing';
import { provideCourseRepositoryFake } from '@marketplace/entities/course/testing';
import { LessonsStore } from './lessons-store';

describe(LessonsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, courseProgressFake } = createStore();
    courseProgressFake.setCourseProgresses(courseProgressMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, courseProgressFake } = createStore();
    courseProgressFake.setCourseProgresses(courseProgressMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCourseRepositoryFake(),
        provideCourseProgressRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LessonsStore),
      courseProgressFake: TestBed.inject(CourseProgressRepositoryFake),
    };
  }
});
