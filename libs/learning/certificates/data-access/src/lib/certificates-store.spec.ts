import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
  provideCourseProgressRepositoryFake,
} from '@marketplace/entities/course-progress/testing';
import { CertificatesStore } from './certificates-store';

describe(CertificatesStore, () => {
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

  it('loads again when it hears something', async () => {
    const { store, courseProgressFake } = createStore();
    courseProgressFake.setCourseProgresses(courseProgressMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    courseProgressFake.setCourseProgresses(courseProgressMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'course.finished',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'certificate-check',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'learning/certificates/certificate-check',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideCourseProgressRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CertificatesStore),
      api: TestBed.inject(ApiClientFake),
      courseProgressFake: TestBed.inject(CourseProgressRepositoryFake),
    };
  }
});
