import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { provideSettlementFakes } from '@marketplace/saleroom/settlement/testing';
import { SettleALotPage } from '../settle-a-lot-page/settle-a-lot-page';

describe(SettleALotPage, () => {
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
      await screen.findByRole('button', { name: 'Save the result' }),
    );

    expect(await screen.findByText('The lot is settled.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(TestBed.inject(LotRepositoryFake).getLots()).toMatchObject([
      { title: 'Something better' },
    ]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the result' });
    TestBed.inject(LotRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the result' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = lotMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideSettlementFakes({ lots: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(SettleALotPage);
  }
});
