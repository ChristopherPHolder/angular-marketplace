import { TestBed } from '@angular/core/testing';
import { DocumentRepository } from '@marketplace/entities/document/data-access';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { HandbookStore } from '@marketplace/staff/handbook/data-access';
import { provideHandbookFakes } from './provide-handbook-fakes';

describe(provideHandbookFakes, () => {
  it('starts with a few documents', async () => {
    TestBed.configureTestingModule({ providers: [provideHandbookFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(HandbookStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideHandbookFakes({
          documents: [documentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(DocumentRepositoryFake).getDocuments()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideHandbookFakes()] });
    TestBed.inject(DocumentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(DocumentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
