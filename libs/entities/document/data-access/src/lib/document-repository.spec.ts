import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { Document } from '@marketplace/entities/document/model';
import { DocumentLoader } from './document-loader';
import { DocumentRepository } from './document-repository';

// Not the mother: that one is built on this library.
const document: Document = {
  id: 'demo:1',
  status: 'draft',
  title: 'Rental contract',
  number: 'D-2001',
  kind: 'contract',
  version: 1,
  confirmedByIds: ['demo:1'],
  updatedAt: '2026-03-09T12:00:00Z',
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...document,
    id: `demo:${index + 1}`,
  }));

describe(DocumentRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createDocumentRepository();
    api.onGet('markets/orbit/documents', {
      items: createMany(2),
      total: 9,
      page: 2,
      pageSize: 2,
    });

    const page = await repository.list({
      text: 'comet',
      sort: '-id',
      page: 2,
      filters: { id: 'demo:1' },
    });

    expect(page).toMatchObject({
      items: [{ id: 'demo:1' }, { id: 'demo:2' }],
      total: 9,
    });
    expect(api.reads[0].params).toMatchObject({
      text: 'comet',
      sort: '-id',
      page: 2,
      'filter.id': 'demo:1',
    });
  });

  it('leaves out what came in broken', async () => {
    const { repository, api } = createDocumentRepository();
    const items = [{ id: 'demo:7' }, document];
    api.onGet('markets/orbit/documents', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([document]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createDocumentRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/documents', ({ params }) => {
      const ids = String(params['ids']).split(',');
      return {
        items: all.filter(({ id }) => ids.includes(id)),
        total: 0,
        page: 1,
        pageSize: 50,
      };
    });

    const found = await repository.find([
      'demo:60',
      'demo:99',
      ...all.map(({ id }) => id),
    ]);

    expect(found.slice(0, 2).map(({ id }) => id)).toEqual([
      'demo:60',
      'demo:1',
    ]);
    expect(found).toHaveLength(61);
    expect(api.reads).toHaveLength(2);
  });

  it('sends changes to where it came from', async () => {
    const { repository, api } = createDocumentRepository();
    api.onPut('markets/orbit/documents/demo%3A1', ({ body }) => ({
      ...document,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      title: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.title).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { title: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/documents/demo%3A1' },
    ]);
  });
});

describe(DocumentLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createDocumentRepository();
    api.onGet('markets/orbit/documents/demo%3A1', document);
    api.onGet('markets/orbit/documents/demo%3A2', {
      ...document,
      id: 'demo:2',
    });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(DocumentLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createDocumentRepository();
    api.onGet('markets/orbit/documents', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(DocumentLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createDocumentRepository();
    api.fail('GET', 'markets/orbit/documents', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(DocumentLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createDocumentRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(DocumentRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
