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
import { provideReportRepositoryFake } from '@marketplace/entities/report/testing';
import { DataExportsStore } from './data-exports-store';

describe(DataExportsStore, () => {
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
    ).toContainEqual({ value: 'final', label: 'Make final' });
    expect(store.steps(documentMother.build({ status: 'archived' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, documentFake } = createStore();
    const document = documentMother.build({ status: 'draft' });
    documentFake.setDocuments([document]);

    await expect(store.move(document, 'final')).resolves.toMatchObject({
      status: 'final',
    });

    expect(documentFake.getDocuments()).toMatchObject([{ status: 'final' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'request-an-export',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'reporting/data-exports/request-an-export',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/reporting/data-exports/choose-an-export-format';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('choose-an-export-format'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('choose-an-export-format', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideDocumentRepositoryFake(),
        provideReportRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DataExportsStore),
      api: TestBed.inject(ApiClientFake),
      documentFake: TestBed.inject(DocumentRepositoryFake),
    };
  }
});
