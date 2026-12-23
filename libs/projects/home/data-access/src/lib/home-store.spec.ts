import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ProjectRepositoryFake,
  projectMother,
  provideProjectRepositoryFake,
} from '@marketplace/entities/project/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { HomeStore } from './home-store';

describe(HomeStore, () => {
  it('lists again after something was removed', async () => {
    const { store, projectFake } = createStore();
    projectFake.setProjects(projectMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(projectMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'running', label: 'Start' });
    expect(store.steps(projectMother.build({ status: 'done' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, projectFake } = createStore();
    const project = projectMother.build({ status: 'planned' });
    projectFake.setProjects([project]);

    await expect(store.move(project, 'running')).resolves.toMatchObject({
      status: 'running',
    });

    expect(projectFake.getProjects()).toMatchObject([{ status: 'running' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('archive-projects', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'projects/home/archive-projects',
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
        provideProjectRepositoryFake(),
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HomeStore),
      api: TestBed.inject(ApiClientFake),
      projectFake: TestBed.inject(ProjectRepositoryFake),
    };
  }
});
