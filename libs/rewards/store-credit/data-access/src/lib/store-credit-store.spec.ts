import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { StoreCreditStore } from './store-credit-store';

describe(StoreCreditStore, () => {
  it('lists again after something was removed', async () => {
    const { store, ledgerEntryFake } = createStore();
    ledgerEntryFake.setLedgerEntries(ledgerEntryMother.list(3));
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
      store.steps(ledgerEntryMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'posted', label: 'Post it' });
    expect(
      store.steps(ledgerEntryMother.build({ status: 'cancelled' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, ledgerEntryFake } = createStore();
    const ledgerEntry = ledgerEntryMother.build({ status: 'draft' });
    ledgerEntryFake.setLedgerEntries([ledgerEntry]);

    await expect(store.move(ledgerEntry, 'posted')).resolves.toMatchObject({
      status: 'posted',
    });

    expect(ledgerEntryFake.getLedgerEntries()).toMatchObject([
      { status: 'posted' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'issue-store-credit',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rewards/store-credit/issue-store-credit',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideLedgerEntryRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(StoreCreditStore),
      api: TestBed.inject(ApiClientFake),
      ledgerEntryFake: TestBed.inject(LedgerEntryRepositoryFake),
    };
  }
});
