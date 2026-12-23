import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
} from '@marketplace/entities/bank-transaction/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/treasury/home/testing';
import { CashTodayWidget } from '../cash-today-widget/cash-today-widget';

describe(CashTodayWidget, () => {
  it('names the groups and what they come to', async () => {
    mountCashToday();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountCashToday({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountCashToday({
      seed: { bankTransactions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No money moved');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCashToday({ seed: { bankTransactions: [] } });

    const words = await screen.findByText('No money moved');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCashToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCashToday({
    seed = { bankTransactions: bankTransactionMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BankTransactionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CashTodayWidget);
    return repository;
  }
});
