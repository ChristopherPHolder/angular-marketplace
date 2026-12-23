import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideArticleRepositoryFake } from '@marketplace/entities/article/testing';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { HomeStore } from './home-store';

describe(HomeStore, () => {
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
      value: 'done',
      label: 'Mark as done',
    });
    expect(store.steps(taskMother.build({ status: 'done' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, taskFake } = createStore();
    const task = taskMother.build({ status: 'open' });
    taskFake.setTasks([task]);

    await expect(store.move(task, 'done')).resolves.toMatchObject({
      status: 'done',
    });

    expect(taskFake.getTasks()).toMatchObject([{ status: 'done' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideArticleRepositoryFake(),
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HomeStore),
      taskFake: TestBed.inject(TaskRepositoryFake),
    };
  }
});
