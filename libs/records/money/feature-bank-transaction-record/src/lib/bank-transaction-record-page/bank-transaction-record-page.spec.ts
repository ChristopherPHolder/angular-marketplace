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
import { bankTransactionTitle } from '@marketplace/entities/bank-transaction/model';
import {
  bankTransactionMother,
  provideBankTransactionRepositoryFake,
  BankTransactionRepositoryFake,
} from '@marketplace/entities/bank-transaction/testing';
import { BankTransactionRecordPage } from './bank-transaction-record-page';

describe(BankTransactionRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = bankTransactionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBankTransactionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(BankTransactionRepositoryFake).setBankTransactions([one]);
    TestBed.createComponent(BankTransactionRecordPage);

    expect(
      (await screen.findAllByText(bankTransactionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
