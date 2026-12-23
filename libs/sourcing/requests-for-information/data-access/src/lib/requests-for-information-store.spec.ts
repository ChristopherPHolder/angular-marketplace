import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  FormRepositoryFake,
  formMother,
  provideFormRepositoryFake,
} from '@marketplace/entities/form/testing';
import { provideSupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { RequestsForInformationStore } from './requests-for-information-store';

describe(RequestsForInformationStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'score-the-answers',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'sourcing/requests-for-information/score-the-answers',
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
        provideFormRepositoryFake(),
        provideSupplierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RequestsForInformationStore),
      api: TestBed.inject(ApiClientFake),
      formFake: TestBed.inject(FormRepositoryFake),
    };
  }
});
