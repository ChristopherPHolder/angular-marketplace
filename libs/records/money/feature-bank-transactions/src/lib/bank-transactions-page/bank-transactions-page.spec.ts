import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { bankTransactionTitle } from '@marketplace/entities/bank-transaction/model';
import {
  bankTransactionMother,
  provideBankTransactionRepositoryFake,
  BankTransactionRepositoryFake,
} from '@marketplace/entities/bank-transaction/testing';
import { BankTransactionsPage } from './bank-transactions-page';

describe(BankTransactionsPage, () => {
  it('shows what there is', async () => {
    const one = bankTransactionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBankTransactionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(BankTransactionRepositoryFake).setBankTransactions([one]);
    TestBed.createComponent(BankTransactionsPage);

    expect(
      (await screen.findAllByText(bankTransactionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
