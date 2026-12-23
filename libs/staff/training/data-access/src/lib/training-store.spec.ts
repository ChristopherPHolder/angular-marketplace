import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  TrainingRepositoryFake,
  provideTrainingRepositoryFake,
  trainingMother,
} from '@marketplace/entities/training/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { TrainingStore } from './training-store';

describe(TrainingStore, () => {
  it('lists again after something was removed', async () => {
    const { store, trainingFake } = createStore();
    trainingFake.setTrainings(trainingMother.list(3));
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
      store.steps(trainingMother.build({ status: 'open' })),
    ).toContainEqual({ value: 'booked', label: 'Book it' });
    expect(store.steps(trainingMother.build({ status: 'passed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, trainingFake } = createStore();
    const training = trainingMother.build({ status: 'open' });
    trainingFake.setTrainings([training]);

    await expect(store.move(training, 'booked')).resolves.toMatchObject({
      status: 'booked',
    });

    expect(trainingFake.getTrainings()).toMatchObject([{ status: 'booked' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideTrainingRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TrainingStore),
      trainingFake: TestBed.inject(TrainingRepositoryFake),
    };
  }
});
