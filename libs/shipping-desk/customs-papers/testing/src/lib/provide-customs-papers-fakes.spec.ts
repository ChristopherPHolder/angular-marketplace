import { TestBed } from '@angular/core/testing';
import { DocumentRepository } from '@marketplace/entities/document/data-access';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { provideCustomsPapersFakes } from './provide-customs-papers-fakes';

describe(provideCustomsPapersFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCustomsPapersFakes({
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
      providers: [provideCustomsPapersFakes()],
    });
    TestBed.inject(DocumentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(DocumentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
