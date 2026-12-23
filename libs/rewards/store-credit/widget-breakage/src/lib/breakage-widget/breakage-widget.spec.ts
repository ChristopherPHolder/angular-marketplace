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
  StoreCreditSeed,
  provideStoreCreditFakes,
} from '@marketplace/rewards/store-credit/testing';
import { BreakageWidget } from '../breakage-widget/breakage-widget';

describe(BreakageWidget, () => {
  it('adds up what counts', async () => {
    mountBreakage();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountBreakage({
      seed: { ledgerEntries: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No entries yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBreakage({ seed: { ledgerEntries: [] } });

    const words = await screen.findByText('No entries yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBreakage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBreakage({
    seed = { ledgerEntries: ledgerEntryMother.list(4, { status: 'posted' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: StoreCreditSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideStoreCreditFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(LedgerEntryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BreakageWidget);
    return repository;
  }
});
