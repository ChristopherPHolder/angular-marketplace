import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ledgerAccountTitle } from '@marketplace/entities/ledger-account/model';
import {
  ledgerAccountMother,
  provideLedgerAccountRepositoryFake,
  LedgerAccountRepositoryFake,
} from '@marketplace/entities/ledger-account/testing';
import { LedgerAccountsPage } from './ledger-accounts-page';

describe(LedgerAccountsPage, () => {
  it('shows what there is', async () => {
    const one = ledgerAccountMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideLedgerAccountRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(LedgerAccountRepositoryFake).setLedgerAccounts([one]);
    TestBed.createComponent(LedgerAccountsPage);

    expect(
      (await screen.findAllByText(ledgerAccountTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
