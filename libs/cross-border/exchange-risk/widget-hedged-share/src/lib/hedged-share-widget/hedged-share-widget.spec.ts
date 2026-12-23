import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ExchangeRiskSeed,
  provideExchangeRiskFakes,
} from '@marketplace/cross-border/exchange-risk/testing';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
} from '@marketplace/entities/bank-transaction/testing';
import { HedgedShareWidget } from '../hedged-share-widget/hedged-share-widget';

describe(HedgedShareWidget, () => {
  it('adds up what counts', async () => {
    mountHedgedShare();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountHedgedShare({
      seed: { bankTransactions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No transactions yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountHedgedShare({ seed: { bankTransactions: [] } });

    const words = await screen.findByText('No transactions yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountHedgedShare({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountHedgedShare({
    seed = {
      bankTransactions: bankTransactionMother.list(4, { status: 'matched' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ExchangeRiskSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideExchangeRiskFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BankTransactionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(HedgedShareWidget);
    return repository;
  }
});
