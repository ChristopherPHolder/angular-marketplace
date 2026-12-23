import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LedgerAccountRepositoryFake,
  ledgerAccountMother,
} from '@marketplace/entities/ledger-account/testing';
import {
  AccountsSeed,
  provideAccountsFakes,
} from '@marketplace/finance/accounts/testing';
import { AccountBalanceWidget } from '../account-balance-widget/account-balance-widget';

describe(AccountBalanceWidget, () => {
  it('shows no more than the market wants', async () => {
    mountAccountBalance({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(ledgerAccountMother.list(4).map((one) => one.name)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountAccountBalance({ label: 'In a tab' });

    await screen.findAllByText(ledgerAccountMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Accounts' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountAccountBalance({
      seed: { ledgerAccounts: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no accounts');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAccountBalance({ seed: { ledgerAccounts: [] } });

    const words = await screen.findByText('There are no accounts');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAccountBalance({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['cards', 'table'])('says what matters as “%s”', async (design) => {
    mountAccountBalance({ design });

    expect(
      (await screen.findAllByText(ledgerAccountMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountAccountBalance({
    seed = { ledgerAccounts: ledgerAccountMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AccountsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAccountsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(LedgerAccountRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AccountBalanceWidget);
    return repository;
  }
});
