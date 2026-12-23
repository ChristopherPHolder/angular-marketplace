import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  LedgerAccountRepositoryFake,
  ledgerAccountMother,
  provideLedgerAccountRepositoryFake,
} from '@marketplace/entities/ledger-account/testing';
import { AccountsStore } from './accounts-store';

describe(AccountsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, ledgerAccountFake } = createStore();
    ledgerAccountFake.setLedgerAccounts(ledgerAccountMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(ledgerAccountMother.build({ status: 'open' })),
    ).toContainEqual({ value: 'locked', label: 'Lock' });
    expect(
      store.steps(ledgerAccountMother.build({ status: 'closed' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, ledgerAccountFake } = createStore();
    const ledgerAccount = ledgerAccountMother.build({ status: 'open' });
    ledgerAccountFake.setLedgerAccounts([ledgerAccount]);

    await expect(store.move(ledgerAccount, 'locked')).resolves.toMatchObject({
      status: 'locked',
    });

    expect(ledgerAccountFake.getLedgerAccounts()).toMatchObject([
      { status: 'locked' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideLedgerAccountRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AccountsStore),
      ledgerAccountFake: TestBed.inject(LedgerAccountRepositoryFake),
    };
  }
});
