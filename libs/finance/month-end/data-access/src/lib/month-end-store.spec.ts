import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideLedgerAccountRepositoryFake } from '@marketplace/entities/ledger-account/testing';
import { provideLedgerEntryRepositoryFake } from '@marketplace/entities/ledger-entry/testing';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { MonthEndStore } from './month-end-store';

describe(MonthEndStore, () => {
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
    expect(store.steps(taskMother.build({ status: 'waiting' }))).toEqual([]);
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('close-the-month', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'finance/month-end/close-the-month',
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
        provideTaskRepositoryFake(),
        provideLedgerEntryRepositoryFake(),
        provideLedgerAccountRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MonthEndStore),
      api: TestBed.inject(ApiClientFake),
      taskFake: TestBed.inject(TaskRepositoryFake),
    };
  }
});
