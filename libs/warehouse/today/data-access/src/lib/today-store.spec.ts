import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideStockItemRepositoryFake } from '@marketplace/entities/stock-item/testing';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { TodayStore } from './today-store';

describe(TodayStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideTaskRepositoryFake(),
        provideStockItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TodayStore),
      taskFake: TestBed.inject(TaskRepositoryFake),
    };
  }
});
