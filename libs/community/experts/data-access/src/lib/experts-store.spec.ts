import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  QuestionRepositoryFake,
  provideQuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { ExpertsStore } from './experts-store';

describe(ExpertsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, questionFake } = createStore();
    questionFake.setQuestions(questionMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, questionFake } = createStore();
    questionFake.setQuestions(questionMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideQuestionRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ExpertsStore),
      questionFake: TestBed.inject(QuestionRepositoryFake),
    };
  }
});
