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
import { abuseReportTitle } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import {
  FraudScreeningSeed,
  provideFraudScreeningFakes,
} from '@marketplace/insurance/fraud-screening/testing';
import { SuspiciousClaimsPage } from '../suspicious-claims-page/suspicious-claims-page';

describe(SuspiciousClaimsPage, () => {
  it('shows what there is', async () => {
    const abuseReports = abuseReportMother.list(3, {});
    await openPage({ abuseReports });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Suspicious claims',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(abuseReportTitle(abuseReports[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      abuseReports: [
        abuseReportMother.build({ id: 'demo:1', subjectText: 'Lantern' }),
        abuseReportMother.build({ id: 'demo:2', subjectText: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ abuseReports: abuseReportMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const abuseReports = abuseReportMother.list(1, {});
    await openPage({ abuseReports }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(AbuseReportRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(abuseReportTitle(abuseReports[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      abuseReports: abuseReportMother.list(2, { status: 'open' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Look into it (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(AbuseReportRepositoryFake)
          .getAbuseReports()
          .map(({ status }) => status),
      )
      .toEqual(['investigating', 'investigating']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = abuseReportMother.list(2);
    await openPage(
      {
        abuseReports: [
          { ...first, status: 'open' },
          { ...second, status: 'investigating' },
        ],
      },
      '?status=investigating',
    );

    expect(
      (await screen.findAllByText(abuseReportTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(abuseReportTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: FraudScreeningSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideFraudScreeningFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SuspiciousClaimsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(AbuseReportRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
