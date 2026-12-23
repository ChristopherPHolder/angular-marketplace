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
import {
  CurrencyConversionSeed,
  provideCurrencyConversionFakes,
} from '@marketplace/treasury/currency-conversion/testing';
import { ScheduledWidget } from '../scheduled-widget/scheduled-widget';

describe(ScheduledWidget, () => {
  it('shows no more than the market wants', async () => {
    mountScheduled({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(bankTransactionMother.list(4).map((one) => one.counterparty)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountScheduled({ label: 'In a tab' });

    await screen.findAllByText(bankTransactionMother.list(1)[0].counterparty);
    expect(screen.queryByRole('heading', { name: 'Scheduled' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountScheduled({
      seed: { bankTransactions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is scheduled');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountScheduled({ seed: { bankTransactions: [] } });

    const words = await screen.findByText('Nothing is scheduled');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountScheduled({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountScheduled();

    expect(
      (
        await screen.findAllByText(
          bankTransactionMother.list(1)[0].counterparty,
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountScheduled({
    seed = {
      bankTransactions: bankTransactionMother.list(4, {
        status: 'new',
        bookedAt: '2026-03-02T10:00:00Z',
      }),
    },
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
    TestBed.createComponent(ScheduledWidget);
    return repository;
  }
});
