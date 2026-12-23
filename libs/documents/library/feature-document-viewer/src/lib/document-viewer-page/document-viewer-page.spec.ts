import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideLibraryFakes } from '@marketplace/documents/library/testing';
import {
  DocumentStatus,
  documentTitle,
} from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { DocumentViewerPage } from '../document-viewer-page/document-viewer-page';

describe(DocumentViewerPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(documentTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(documentTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(documentTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'final' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Archive' }),
    );

    await expect
      .poll(() => fake.getDocuments())
      .toMatchObject([{ status: 'archived' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Valid from')).length).toBeGreaterThan(
      0,
    );
  });

  const ONE = documentMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: DocumentStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideLibraryFakes({ documents: [{ ...ONE, status }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(DocumentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DocumentViewerPage);
    return fake;
  }
});
