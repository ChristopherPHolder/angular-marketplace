import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { DocumentRepository } from '@marketplace/entities/document/data-access';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { AccountDocumentsStore } from '@marketplace/organization/account-documents/data-access';
import { provideAccountDocumentsFakes } from './provide-account-documents-fakes';

describe(provideAccountDocumentsFakes, () => {
  it('starts with a few documents', async () => {
    TestBed.configureTestingModule({
      providers: [provideAccountDocumentsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AccountDocumentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAccountDocumentsFakes({
          documents: [documentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(DocumentRepositoryFake).getDocuments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideAccountDocumentsFakes()],
    });
    TestBed.inject(DocumentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(DocumentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
