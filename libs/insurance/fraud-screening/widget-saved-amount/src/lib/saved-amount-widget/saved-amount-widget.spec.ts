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
  FraudScreeningSeed,
  provideFraudScreeningFakes,
} from '@marketplace/insurance/fraud-screening/testing';
import { SavedAmountWidget } from '../saved-amount-widget/saved-amount-widget';

describe(SavedAmountWidget, () => {
  it('adds up what counts', async () => {
    mountSavedAmount();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountSavedAmount({
      seed: { abuseReports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No alerts yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSavedAmount({ seed: { abuseReports: [] } });

    const words = await screen.findByText('No alerts yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSavedAmount({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSavedAmount({
    seed = {
      abuseReports: abuseReportMother.list(4, { status: 'action-taken' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FraudScreeningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFraudScreeningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AbuseReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SavedAmountWidget);
    return repository;
  }
});
