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
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { provideSpinAndWinFakes } from '@marketplace/marketing/spin-and-win/testing';
import { GameEditorPage } from '../game-editor-page/game-editor-page';

describe(GameEditorPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (screen.queryByLabelText(/^Name(?!\s*\w)/) as HTMLInputElement | null)
            ?.value,
      )
      .toBe(ONE.name);

    await fillInForm({ Name: 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the game' }),
    );

    expect(await screen.findByText('Saved.')).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(PromotionRepositoryFake).getPromotions(),
    ).toMatchObject([{ name: 'Something better' }]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the game' });
    TestBed.inject(PromotionRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the game' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = promotionMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideSpinAndWinFakes({ promotions: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(GameEditorPage);
  }
});
