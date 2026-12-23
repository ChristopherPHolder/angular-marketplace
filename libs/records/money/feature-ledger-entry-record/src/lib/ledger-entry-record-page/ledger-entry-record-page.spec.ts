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
import { ledgerEntryTitle } from '@marketplace/entities/ledger-entry/model';
import {
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
  LedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';
import { LedgerEntryRecordPage } from './ledger-entry-record-page';

describe(LedgerEntryRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = ledgerEntryMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideLedgerEntryRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(LedgerEntryRepositoryFake).setLedgerEntries([one]);
    TestBed.createComponent(LedgerEntryRecordPage);

    expect(
      (await screen.findAllByText(ledgerEntryTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
