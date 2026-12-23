import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import {
  FraudPaymentsSeed,
  provideFraudPaymentsFakes,
} from '@marketplace/treasury/fraud-payments/testing';
import { LossRateWidget } from '../loss-rate-widget/loss-rate-widget';

describe(LossRateWidget, () => {
  it('adds up what counts', async () => {
    mountLossRate();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountLossRate({
      seed: { abuseReports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no reports');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLossRate({ seed: { abuseReports: [] } });

    const words = await screen.findByText('There are no reports');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLossRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountLossRate({
    seed = {
      abuseReports: abuseReportMother.list(4, { status: 'action-taken' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FraudPaymentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFraudPaymentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AbuseReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LossRateWidget);
    return repository;
  }
});
