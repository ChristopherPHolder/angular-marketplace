import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { providePolicyRepositoryFake } from '@marketplace/entities/policy/testing';
import { StatementsOfReasonsStore } from './statements-of-reasons-store';

describe(StatementsOfReasonsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, documentFake } = createStore();
    documentFake.setDocuments(documentMother.list(3));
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
      store.steps(documentMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'review', label: 'Send for review' });
    expect(store.steps(documentMother.build({ status: 'archived' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, documentFake } = createStore();
    const document = documentMother.build({ status: 'draft' });
    documentFake.setDocuments([document]);

    await expect(store.move(document, 'review')).resolves.toMatchObject({
      status: 'review',
    });

    expect(documentFake.getDocuments()).toMatchObject([{ status: 'review' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'write-a-statement',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'trust-safety/statements-of-reasons/write-a-statement',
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
        provideDocumentRepositoryFake(),
        providePolicyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(StatementsOfReasonsStore),
      api: TestBed.inject(ApiClientFake),
      documentFake: TestBed.inject(DocumentRepositoryFake),
    };
  }
});
