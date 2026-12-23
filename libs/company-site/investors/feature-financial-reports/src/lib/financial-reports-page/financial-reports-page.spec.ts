import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  InvestorsSeed,
  provideInvestorsFakes,
} from '@marketplace/company-site/investors/testing';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import { FinancialReportsPage } from '../financial-reports-page/financial-reports-page';

describe(FinancialReportsPage, () => {
  it('shows what there is', async () => {
    const documents = documentMother.list(3, { kind: 'report' });
    await openPage({ documents });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Financial reports',
      }),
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
          kind: 'report',
        }),
        documentMother.build({
          id: 'demo:2',
          title: 'Compass',
          kind: 'report',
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
      { documents: documentMother.list(2, { kind: 'report' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const documents = documentMother.list(1, { kind: 'report' });
    await openPage({ documents }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(DocumentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(documentTitle(documents[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: InvestorsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideInvestorsFakes(seed),
        provideRouter(
          [{ path: 'page', component: FinancialReportsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(DocumentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
