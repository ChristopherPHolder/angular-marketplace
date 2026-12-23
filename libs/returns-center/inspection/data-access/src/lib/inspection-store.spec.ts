import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import { InspectionStore } from './inspection-store';

describe(InspectionStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, taskFake } = createStore();
    taskFake.setTasks(taskMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.tasks(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.tasks(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideTaskRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(InspectionStore),
      taskFake: TestBed.inject(TaskRepositoryFake),
    };
  }
});
