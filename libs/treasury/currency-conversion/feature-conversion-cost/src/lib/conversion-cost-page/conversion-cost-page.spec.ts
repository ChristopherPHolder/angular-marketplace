import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { ConversionCostPage } from '../conversion-cost-page/conversion-cost-page';

describe(ConversionCostPage, () => {
  it('shows the newest', async () => {
    openPage({
      bankTransactions: [bankTransactionMother.build({ id: 'demo:3' })],
    });

    expect(
      (
        await screen.findAllByText(
          bankTransactionTitle(bankTransactionMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      bankTransactions: bankTransactionMother.list(3, { status: 'new' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('To match')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ bankTransactions: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          bankTransactionTitle(bankTransactionMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Conversions/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/treasury/currency-conversion');
  });

  function openPage(seed: CurrencyConversionSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCurrencyConversionFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(BankTransactionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ConversionCostPage);
    return fake;
  }
});
