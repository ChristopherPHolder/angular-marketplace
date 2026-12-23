import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ledgerAccountTitle } from '@marketplace/entities/ledger-account/model';
import {
  ledgerAccountMother,
  provideLedgerAccountRepositoryFake,
  LedgerAccountRepositoryFake,
} from '@marketplace/entities/ledger-account/testing';
import { LedgerAccountRecordPage } from './ledger-account-record-page';

describe(LedgerAccountRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = ledgerAccountMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideLedgerAccountRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(LedgerAccountRepositoryFake).setLedgerAccounts([one]);
    TestBed.createComponent(LedgerAccountRecordPage);

    expect(
      (await screen.findAllByText(ledgerAccountTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
