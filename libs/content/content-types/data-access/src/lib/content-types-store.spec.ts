import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideFormAnswerRepositoryFake } from '@marketplace/entities/form-answer/testing';
import {
  FormRepositoryFake,
  formMother,
  provideFormRepositoryFake,
} from '@marketplace/entities/form/testing';
import { ContentTypesStore } from './content-types-store';

describe(ContentTypesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, formFake } = createStore();
    formFake.setForms(formMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(formMother.build({ status: 'draft' }))).toContainEqual({
      value: 'open',
      label: 'Open again',
    });
    expect(store.steps(formMother.build({ status: 'archived' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, formFake } = createStore();
    const form = formMother.build({ status: 'draft' });
    formFake.setForms([form]);

    await expect(store.move(form, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(formFake.getForms()).toMatchObject([{ status: 'open' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideFormRepositoryFake(),
        provideFormAnswerRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ContentTypesStore),
      formFake: TestBed.inject(FormRepositoryFake),
    };
  }
});
