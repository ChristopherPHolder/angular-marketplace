import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { provideVehicleRepositoryFake } from '@marketplace/entities/vehicle/testing';
import { MaintenanceStore } from './maintenance-store';

describe(MaintenanceStore, () => {
  it('lists again after something was removed', async () => {
    const { store, taskFake } = createStore();
    taskFake.setTasks(taskMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(taskMother.build({ status: 'open' }))).toContainEqual({
      value: 'doing',
      label: 'Start on it',
    });
    expect(store.steps(taskMother.build({ status: 'done' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, taskFake } = createStore();
    const task = taskMother.build({ status: 'open' });
    taskFake.setTasks([task]);

    await expect(store.move(task, 'doing')).resolves.toMatchObject({
      status: 'doing',
    });

    expect(taskFake.getTasks()).toMatchObject([{ status: 'doing' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('report-a-defect', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'fleet/maintenance/report-a-defect',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/fleet/maintenance/maintenance-plan';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('maintenance-plan'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('maintenance-plan', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideVehicleRepositoryFake(),
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MaintenanceStore),
      api: TestBed.inject(ApiClientFake),
      taskFake: TestBed.inject(TaskRepositoryFake),
    };
  }
});
