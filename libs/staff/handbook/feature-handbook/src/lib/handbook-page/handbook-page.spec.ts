import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import {
  HandbookSeed,
  provideHandbookFakes,
} from '@marketplace/staff/handbook/testing';
import { HandbookPage } from '../handbook-page/handbook-page';

describe(HandbookPage, () => {
  it('shows what there is', async () => {
    const documents = documentMother.list(3, { kind: 'handbook' });
    await openPage({ documents });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Handbook' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(documentTitle(documents[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      documents: [
        documentMother.build({
          id: 'demo:1',
          title: 'Lantern',
          kind: 'handbook',
        }),
        documentMother.build({
          id: 'demo:2',
          title: 'Compass',
          kind: 'handbook',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { documents: documentMother.list(2, { kind: 'handbook' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const documents = documentMother.list(1, { kind: 'handbook' });
    await openPage({ documents }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(DocumentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(documentTitle(documents[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ documents: documentMother.list(2, { kind: 'handbook' }) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(DocumentRepositoryFake).getDocuments().length)
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = documentMother.list(2, { kind: 'handbook' });
    await openPage(
      {
        documents: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(documentTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(documentTitle(first))).toEqual([]);
  });

  async function openPage(seed: HandbookSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHandbookFakes(seed),
        provideRouter(
          [{ path: 'page', component: HandbookPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(DocumentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
