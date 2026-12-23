import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CourseRepositoryFake,
  courseMother,
  provideCourseRepositoryFake,
} from '@marketplace/entities/course/testing';
import { provideSellerRepositoryFake } from '@marketplace/entities/seller/testing';
import { AcademyStore } from './academy-store';

describe(AcademyStore, () => {
  it('lists again after something was removed', async () => {
    const { store, courseFake } = createStore();
    courseFake.setCourses(courseMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(courseMother.build({ status: 'draft' }))).toContainEqual(
      { value: 'published', label: 'Publish' },
    );
  });

  it('takes a step', async () => {
    const { store, courseFake } = createStore();
    const course = courseMother.build({ status: 'draft' });
    courseFake.setCourses([course]);

    await expect(store.move(course, 'published')).resolves.toMatchObject({
      status: 'published',
    });

    expect(courseFake.getCourses()).toMatchObject([{ status: 'published' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'book-a-coaching-call',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-success/academy/book-a-coaching-call',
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
        provideCourseRepositoryFake(),
        provideSellerRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AcademyStore),
      api: TestBed.inject(ApiClientFake),
      courseFake: TestBed.inject(CourseRepositoryFake),
    };
  }
});
