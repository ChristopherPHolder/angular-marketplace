import { TestBed } from '@angular/core/testing';
import { LedgerEntryRepository } from '@marketplace/entities/ledger-entry/data-access';
import {
  LedgerEntryRepositoryFake,
  ledgerEntryMother,
} from '@marketplace/entities/ledger-entry/testing';
import { provideImportTaxesFakes } from './provide-import-taxes-fakes';

describe(provideImportTaxesFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideImportTaxesFakes({
          ledgerEntries: [ledgerEntryMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(LedgerEntryRepositoryFake).getLedgerEntries(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideImportTaxesFakes()] });
    TestBed.inject(LedgerEntryRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LedgerEntryRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
