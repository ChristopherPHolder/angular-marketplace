import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { bankTransactionTitle } from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
} from '@marketplace/entities/bank-transaction/testing';
import {
  CurrencyConversionSeed,
  provideCurrencyConversionFakes,
} from '@marketplace/treasury/currency-conversion/testing';
import { BestRateTodayWidget } from '../best-rate-today-widget/best-rate-today-widget';

const bankTransaction = bankTransactionMother.build({ id: 'demo:1' });

describe(BestRateTodayWidget, () => {
  it('leads to all about it', async () => {
    mountBestRateToday();

    const link = await screen.findByRole('link', {
      name: 'Open latest conversion',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/treasury/currency-conversion');
  });

  it('disappears when there is nothing to show', async () => {
    mountBestRateToday({
      seed: { bankTransactions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was converted');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBestRateToday({ seed: { bankTransactions: [] } });

    const words = await screen.findByText('Nothing was converted');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBestRateToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBestRateToday();

    expect(
      (await screen.findAllByText(bankTransactionTitle(bankTransaction)))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountBestRateToday({
    seed = { bankTransactions: [bankTransaction] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CurrencyConversionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCurrencyConversionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BankTransactionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BestRateTodayWidget);
    return repository;
  }
});
