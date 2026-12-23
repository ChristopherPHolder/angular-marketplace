import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ledgerEntryTitle } from '@marketplace/entities/ledger-entry/model';
import {
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
  LedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';
import { LedgerEntriesPage } from './ledger-entries-page';

describe(LedgerEntriesPage, () => {
  it('shows what there is', async () => {
    const one = ledgerEntryMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideLedgerEntryRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(LedgerEntryRepositoryFake).setLedgerEntries([one]);
    TestBed.createComponent(LedgerEntriesPage);

    expect(
      (await screen.findAllByText(ledgerEntryTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
