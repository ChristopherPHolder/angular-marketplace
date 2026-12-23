import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { LibraryStore } from './library-store';

describe(LibraryStore, () => {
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
      store.steps(documentMother.build({ status: 'final' })),
    ).toContainEqual({ value: 'archived', label: 'Archive' });
    expect(store.steps(documentMother.build({ status: 'draft' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, documentFake } = createStore();
    const document = documentMother.build({ status: 'final' });
    documentFake.setDocuments([document]);

    await expect(store.move(document, 'archived')).resolves.toMatchObject({
      status: 'archived',
    });

    expect(documentFake.getDocuments()).toMatchObject([{ status: 'archived' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideDocumentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LibraryStore),
      documentFake: TestBed.inject(DocumentRepositoryFake),
    };
  }
});
