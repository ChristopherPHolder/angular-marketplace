import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BudgetRepositoryFake,
  budgetMother,
} from '@marketplace/entities/budget/testing';
import {
  SpendingLimitsSeed,
  provideSpendingLimitsFakes,
} from '@marketplace/organization/spending-limits/testing';
import { MyRemainingLimitWidget } from '../my-remaining-limit-widget/my-remaining-limit-widget';

describe(MyRemainingLimitWidget, () => {
  it('adds up what counts', async () => {
    mountMyRemainingLimit();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('28');
  });

  it('disappears when there is nothing to show', async () => {
    mountMyRemainingLimit({
      seed: { budgets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('You have no limit set');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyRemainingLimit({ seed: { budgets: [] } });

    const words = await screen.findByText('You have no limit set');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyRemainingLimit({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMyRemainingLimit({
    seed = {
      budgets: budgetMother.list(4, {
        status: 'active',
        spent: { amount: 7, currency: 'EUR' },
        amount: { amount: 10, currency: 'EUR' },
        ownerId: 'demo:1',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SpendingLimitsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSpendingLimitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BudgetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyRemainingLimitWidget);
    return repository;
  }
});
