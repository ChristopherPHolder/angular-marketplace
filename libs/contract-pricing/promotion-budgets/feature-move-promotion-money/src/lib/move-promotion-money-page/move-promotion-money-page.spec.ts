import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { providePromotionBudgetsFakes } from '@marketplace/contract-pricing/promotion-budgets/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { MovePromotionMoneyPage } from '../move-promotion-money-page/move-promotion-money-page';

describe(MovePromotionMoneyPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'From budget': 'Harbour',
      'To budget': 'Harbour',
      Amount: 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move it' }),
    );

    expect(
      await screen.findByText('Moved. Both budgets show the new amounts.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'contract-pricing/promotion-budgets/move-promotion-money',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Move it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'From budget': 'Harbour',
      'To budget': 'Harbour',
      Amount: 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        providePromotionBudgetsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MovePromotionMoneyPage);
    return api;
  }
});
