import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  BankTransactionStatus,
  bankTransactionTitle,
} from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionRepositoryFake,
  bankTransactionMother,
} from '@marketplace/entities/bank-transaction/testing';
import { provideCurrencyConversionFakes } from '@marketplace/treasury/currency-conversion/testing';
import { ConversionRecordPage } from '../conversion-record-page/conversion-record-page';

describe(ConversionRecordPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(bankTransactionTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect
      .poll(() => document.title)
      .toContain(bankTransactionTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(bankTransactionTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'new' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as matched' }),
    );

    await expect
      .poll(() => fake.getBankTransactions())
      .toMatchObject([{ status: 'matched' }]);
  });

  const ONE = bankTransactionMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: BankTransactionStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideCurrencyConversionFakes({
          bankTransactions: [{ ...ONE, status }],
        }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(BankTransactionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ConversionRecordPage);
    return fake;
  }
});
