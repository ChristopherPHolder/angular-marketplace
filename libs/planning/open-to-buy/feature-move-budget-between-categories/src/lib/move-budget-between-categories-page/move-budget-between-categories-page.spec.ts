import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideOpenToBuyFakes } from '@marketplace/planning/open-to-buy/testing';
import { MoveBudgetBetweenCategoriesPage } from '../move-budget-between-categories-page/move-budget-between-categories-page';

describe(MoveBudgetBetweenCategoriesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'From category': 'Harbour',
      'To category': 'Harbour',
      'Sum to move': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move it' }),
    );

    expect(await screen.findByText('The budget is moved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'planning/open-to-buy/move-budget-between-categories' } },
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
      'From category': 'Harbour',
      'To category': 'Harbour',
      'Sum to move': 5,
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
        provideOpenToBuyFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MoveBudgetBetweenCategoriesPage);
    return api;
  }
});
