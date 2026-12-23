import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import {
  StatementsOfReasonsSeed,
  provideStatementsOfReasonsFakes,
} from '@marketplace/trust-safety/statements-of-reasons/testing';
import { StatementsOfReasonsPage } from '../statements-of-reasons-page/statements-of-reasons-page';

describe(StatementsOfReasonsPage, () => {
  it('shows what there is', async () => {
    const documents = documentMother.list(3, {});
    await openPage({ documents });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Statements of reasons',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(documentTitle(documents[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      documents: [
        documentMother.build({ id: 'demo:1', title: 'Lantern' }),
        documentMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ documents: documentMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const documents = documentMother.list(1, {});
    await openPage({ documents }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(DocumentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(documentTitle(documents[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ documents: documentMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for review (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(DocumentRepositoryFake)
          .getDocuments()
          .map(({ status }) => status),
      )
      .toEqual(['review', 'review']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = documentMother.list(2);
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

  async function openPage(
    seed: StatementsOfReasonsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideStatementsOfReasonsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: StatementsOfReasonsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(DocumentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
