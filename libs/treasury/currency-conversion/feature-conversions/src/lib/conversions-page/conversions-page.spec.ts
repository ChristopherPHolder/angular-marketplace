import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { bankTransactionTitle } from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
} from '@marketplace/entities/bank-transaction/testing';
import {
  CurrencyConversionSeed,
  provideCurrencyConversionFakes,
} from '@marketplace/treasury/currency-conversion/testing';
import { ConversionsPage } from '../conversions-page/conversions-page';

describe(ConversionsPage, () => {
  it('shows what there is', async () => {
    const bankTransactions = bankTransactionMother.list(3, {});
    await openPage({ bankTransactions });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Conversions' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(bankTransactionTitle(bankTransactions[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      bankTransactions: [
        bankTransactionMother.build({ id: 'demo:1', counterparty: 'Lantern' }),
        bankTransactionMother.build({ id: 'demo:2', counterparty: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { bankTransactions: bankTransactionMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const bankTransactions = bankTransactionMother.list(1, {});
    await openPage({ bankTransactions }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(BankTransactionRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(bankTransactionTitle(bankTransactions[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      bankTransactions: bankTransactionMother.list(2, { status: 'new' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as matched (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(BankTransactionRepositoryFake)
          .getBankTransactions()
          .map(({ status }) => status),
      )
      .toEqual(['matched', 'matched']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = bankTransactionMother.list(2);
    await openPage(
      {
        bankTransactions: [
          { ...first, status: 'new' },
          { ...second, status: 'matched' },
        ],
      },
      '?status=matched',
    );

    expect(
      (await screen.findAllByText(bankTransactionTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(bankTransactionTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CurrencyConversionSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCurrencyConversionFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ConversionsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BankTransactionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
