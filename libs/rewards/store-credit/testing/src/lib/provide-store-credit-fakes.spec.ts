import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { LedgerEntryRepository } from '@marketplace/entities/ledger-entry/data-access';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';
import { provideStoreCreditFakes } from './provide-store-credit-fakes';

describe(provideStoreCreditFakes, () => {
  it('starts with a few entries', async () => {
    TestBed.configureTestingModule({
      providers: [provideStoreCreditFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(StoreCreditStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideStoreCreditFakes({
          ledgerEntries: [ledgerEntryMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(LedgerEntryRepositoryFake).getLedgerEntries(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideStoreCreditFakes()] });
    TestBed.inject(LedgerEntryRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LedgerEntryRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
