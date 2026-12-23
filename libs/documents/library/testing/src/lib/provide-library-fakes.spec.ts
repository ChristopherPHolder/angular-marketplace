import { TestBed } from '@angular/core/testing';
import { LibraryStore } from '@marketplace/documents/library/data-access';
import { DocumentRepository } from '@marketplace/entities/document/data-access';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { provideLibraryFakes } from './provide-library-fakes';

describe(provideLibraryFakes, () => {
  it('starts with a few documents', async () => {
    TestBed.configureTestingModule({ providers: [provideLibraryFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LibraryStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLibraryFakes({
          documents: [documentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(DocumentRepositoryFake).getDocuments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLibraryFakes()] });
    TestBed.inject(DocumentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(DocumentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
