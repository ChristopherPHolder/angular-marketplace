import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import {
  RevenueSchedulesSeed,
  provideRevenueSchedulesFakes,
} from '@marketplace/recurring/revenue-schedules/testing';
import { DeferredBalanceWidget } from '../deferred-balance-widget/deferred-balance-widget';

describe(DeferredBalanceWidget, () => {
  it('names the groups and what they come to', async () => {
    mountDeferredBalance();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountDeferredBalance({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountDeferredBalance({
      seed: { ledgerEntries: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('The balance is empty');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDeferredBalance({ seed: { ledgerEntries: [] } });

    const words = await screen.findByText('The balance is empty');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDeferredBalance({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDeferredBalance({
    seed = { ledgerEntries: ledgerEntryMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RevenueSchedulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRevenueSchedulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(LedgerEntryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DeferredBalanceWidget);
    return repository;
  }
});
