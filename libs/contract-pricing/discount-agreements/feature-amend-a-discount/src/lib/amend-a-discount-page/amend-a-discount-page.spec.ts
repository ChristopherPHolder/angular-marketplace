import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideDiscountAgreementsFakes } from '@marketplace/contract-pricing/discount-agreements/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import { AmendADiscountPage } from '../amend-a-discount-page/amend-a-discount-page';

describe(AmendADiscountPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (
            screen.queryByLabelText(
              /^Title(?!\s*\w)/,
            ) as HTMLInputElement | null
          )?.value,
      )
      .toBe(ONE.title);

    await fillInForm({ Title: 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the amendment' }),
    );

    expect(
      await screen.findByText('Amended. Both sides see the new terms.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ContractRepositoryFake).getContracts()).toMatchObject(
      [{ title: 'Something better' }],
    );
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the amendment' });
    TestBed.inject(ContractRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the amendment' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = contractMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideDiscountAgreementsFakes({ contracts: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(AmendADiscountPage);
  }
});
