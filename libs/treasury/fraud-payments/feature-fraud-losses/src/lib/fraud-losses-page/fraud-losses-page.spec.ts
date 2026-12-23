import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { abuseReportTitle } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import {
  FraudPaymentsSeed,
  provideFraudPaymentsFakes,
} from '@marketplace/treasury/fraud-payments/testing';
import { FraudLossesPage } from '../fraud-losses-page/fraud-losses-page';

describe(FraudLossesPage, () => {
  it('shows the newest', async () => {
    openPage({ abuseReports: [abuseReportMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          abuseReportTitle(abuseReportMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ abuseReports: abuseReportMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Open')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ abuseReports: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          abuseReportTitle(abuseReportMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Flagged payments/ })
      ).getAttribute('href'),
    ).toBe('/wheels/treasury/fraud-payments');
  });

  function openPage(seed: FraudPaymentsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideFraudPaymentsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(AbuseReportRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(FraudLossesPage);
    return fake;
  }
});
