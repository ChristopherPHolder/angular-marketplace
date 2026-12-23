import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { paymentTitle } from '@marketplace/entities/payment/model';
import {
  paymentMother,
  providePaymentRepositoryFake,
  PaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { payoutTitle } from '@marketplace/entities/payout/model';
import {
  payoutMother,
  providePayoutRepositoryFake,
  PayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { ledgerAccountTitle } from '@marketplace/entities/ledger-account/model';
import {
  ledgerAccountMother,
  provideLedgerAccountRepositoryFake,
  LedgerAccountRepositoryFake,
} from '@marketplace/entities/ledger-account/testing';
import { ledgerEntryTitle } from '@marketplace/entities/ledger-entry/model';
import {
  ledgerEntryMother,
  provideLedgerEntryRepositoryFake,
  LedgerEntryRepositoryFake,
} from '@marketplace/entities/ledger-entry/testing';
import { bankTransactionTitle } from '@marketplace/entities/bank-transaction/model';
import {
  bankTransactionMother,
  provideBankTransactionRepositoryFake,
  BankTransactionRepositoryFake,
} from '@marketplace/entities/bank-transaction/testing';
import { budgetTitle } from '@marketplace/entities/budget/model';
import {
  budgetMother,
  provideBudgetRepositoryFake,
  BudgetRepositoryFake,
} from '@marketplace/entities/budget/testing';
import { coverTitle } from '@marketplace/entities/cover/model';
import {
  coverMother,
  provideCoverRepositoryFake,
  CoverRepositoryFake,
} from '@marketplace/entities/cover/testing';
import { reportTitle } from '@marketplace/entities/report/model';
import {
  reportMother,
  provideReportRepositoryFake,
  ReportRepositoryFake,
} from '@marketplace/entities/report/testing';
import { routes } from './routes';

describe('routes of records/money', () => {
  it('list payments and open one of them', async () => {
    const one = paymentMother.build();
    const harness = await openMarket(providePaymentRepositoryFake());
    TestBed.inject(PaymentRepositoryFake).setPayments([one]);

    await harness.navigateByUrl('/payments');
    expect(
      (await screen.findAllByText(paymentTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/payments/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: paymentTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list payouts and open one of them', async () => {
    const one = payoutMother.build();
    const harness = await openMarket(providePayoutRepositoryFake());
    TestBed.inject(PayoutRepositoryFake).setPayouts([one]);

    await harness.navigateByUrl('/payouts');
    expect(
      (await screen.findAllByText(payoutTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/payouts/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: payoutTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list ledger-accounts and open one of them', async () => {
    const one = ledgerAccountMother.build();
    const harness = await openMarket(provideLedgerAccountRepositoryFake());
    TestBed.inject(LedgerAccountRepositoryFake).setLedgerAccounts([one]);

    await harness.navigateByUrl('/ledger-accounts');
    expect(
      (await screen.findAllByText(ledgerAccountTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/ledger-accounts/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: ledgerAccountTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list ledger-entries and open one of them', async () => {
    const one = ledgerEntryMother.build();
    const harness = await openMarket(provideLedgerEntryRepositoryFake());
    TestBed.inject(LedgerEntryRepositoryFake).setLedgerEntries([one]);

    await harness.navigateByUrl('/ledger-entries');
    expect(
      (await screen.findAllByText(ledgerEntryTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/ledger-entries/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: ledgerEntryTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list bank-transactions and open one of them', async () => {
    const one = bankTransactionMother.build();
    const harness = await openMarket(provideBankTransactionRepositoryFake());
    TestBed.inject(BankTransactionRepositoryFake).setBankTransactions([one]);

    await harness.navigateByUrl('/bank-transactions');
    expect(
      (await screen.findAllByText(bankTransactionTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/bank-transactions/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: bankTransactionTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list budgets and open one of them', async () => {
    const one = budgetMother.build();
    const harness = await openMarket(provideBudgetRepositoryFake());
    TestBed.inject(BudgetRepositoryFake).setBudgets([one]);

    await harness.navigateByUrl('/budgets');
    expect(
      (await screen.findAllByText(budgetTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/budgets/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: budgetTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list covers and open one of them', async () => {
    const one = coverMother.build();
    const harness = await openMarket(provideCoverRepositoryFake());
    TestBed.inject(CoverRepositoryFake).setCovers([one]);

    await harness.navigateByUrl('/covers');
    expect(
      (await screen.findAllByText(coverTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/covers/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: coverTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list reports and open one of them', async () => {
    const one = reportMother.build();
    const harness = await openMarket(provideReportRepositoryFake());
    TestBed.inject(ReportRepositoryFake).setReports([one]);

    await harness.navigateByUrl('/reports');
    expect(
      (await screen.findAllByText(reportTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/reports/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: reportTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake('records.money.view', 'records.money.manage'),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
