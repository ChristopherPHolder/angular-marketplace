import { TestBed } from '@angular/core/testing';
import { RecordsStore } from '@marketplace/compliance/records/data-access';
import { DocumentRepository } from '@marketplace/entities/document/data-access';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { provideRecordsFakes } from './provide-records-fakes';

describe(provideRecordsFakes, () => {
  it('starts with a few documents', async () => {
    TestBed.configureTestingModule({ providers: [provideRecordsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RecordsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRecordsFakes({
          documents: [documentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(DocumentRepositoryFake).getDocuments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRecordsFakes()] });
    TestBed.inject(DocumentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(DocumentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
