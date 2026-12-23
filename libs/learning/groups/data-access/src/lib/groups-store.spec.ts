import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
  provideCourseProgressRepositoryFake,
} from '@marketplace/entities/course-progress/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { GroupsStore } from './groups-store';

describe(GroupsStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('assign-a-course', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'learning/groups/assign-a-course',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/learning/groups/learning-groups';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('learning-groups'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('learning-groups', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideCourseProgressRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(GroupsStore),
      api: TestBed.inject(ApiClientFake),
      courseProgressFake: TestBed.inject(CourseProgressRepositoryFake),
    };
  }
});
