import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideLedgerAccountRepositoryFake } from '@marketplace/entities/ledger-account/testing';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';
import { LedgerStore } from './ledger-store';

describe(LedgerStore, () => {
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

  it('loads again when it hears something', async () => {
    const { store, ledgerEntryFake } = createStore();
    ledgerEntryFake.setLedgerEntries(ledgerEntryMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    ledgerEntryFake.setLedgerEntries(ledgerEntryMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'till.closed',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideLedgerEntryRepositoryFake(),
        provideLedgerAccountRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LedgerStore),
      ledgerEntryFake: TestBed.inject(LedgerEntryRepositoryFake),
    };
  }
});
