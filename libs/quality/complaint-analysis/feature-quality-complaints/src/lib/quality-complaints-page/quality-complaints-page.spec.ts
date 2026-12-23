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
import { caseTitle } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import {
  ComplaintAnalysisSeed,
  provideComplaintAnalysisFakes,
} from '@marketplace/quality/complaint-analysis/testing';
import { QualityComplaintsPage } from '../quality-complaints-page/quality-complaints-page';

describe(QualityComplaintsPage, () => {
  it('shows what there is', async () => {
    const cases = caseMother.list(3, {});
    await openPage({ cases });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Quality complaints',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(caseTitle(cases[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      cases: [
        caseMother.build({ id: 'demo:1', subject: 'Lantern' }),
        caseMother.build({ id: 'demo:2', subject: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ cases: caseMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const cases = caseMother.list(1, {});
    await openPage({ cases }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CaseRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(caseTitle(cases[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ cases: caseMother.list(2, { status: 'new' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(CaseRepositoryFake)
          .getCases()
          .map(({ status }) => status),
      )
      .toEqual(['open', 'open']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = caseMother.list(2);
    await openPage(
      {
        cases: [
          { ...first, status: 'new' },
          { ...second, status: 'open' },
        ],
      },
      '?status=open',
    );

    expect(
      (await screen.findAllByText(caseTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(caseTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ComplaintAnalysisSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideComplaintAnalysisFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: QualityComplaintsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CaseRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
