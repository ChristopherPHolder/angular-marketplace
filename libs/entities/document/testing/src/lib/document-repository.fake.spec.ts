import { TestBed } from '@angular/core/testing';
import { DocumentRepository } from '@marketplace/entities/document/data-access';
import { readDocument } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  provideDocumentRepositoryFake,
} from './document-repository.fake';
import { documentMother } from './document.mother';

describe(DocumentRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createDocumentRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createDocumentRepositoryFake();

    const created = await repository.create(documentMother.build());

    expect(fake.getDocuments()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createDocumentRepositoryFake();
    fake.setDocuments([documentMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'expired' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'review' }),
    ).toMatchObject({ status: 'review' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createDocumentRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createDocumentRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('documentMother', () => {
  it('makes complete ones that all differ', () => {
    const all = documentMother.list(12);

    expect(all.map(readDocument)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createDocumentRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideDocumentRepositoryFake()],
  });
  const fake = TestBed.inject(DocumentRepositoryFake);
  fake.setDocuments(documentMother.list(5));
  return { fake, repository: TestBed.inject(DocumentRepository) };
}
