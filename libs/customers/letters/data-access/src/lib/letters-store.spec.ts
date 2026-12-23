import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideConversationRepositoryFake } from '@marketplace/entities/conversation/testing';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { LettersStore } from './letters-store';

describe(LettersStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideDocumentRepositoryFake(),
        provideUserRepositoryFake(),
        provideOrderRepositoryFake(),
        provideConversationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LettersStore),
      documentFake: TestBed.inject(DocumentRepositoryFake),
    };
  }
});
