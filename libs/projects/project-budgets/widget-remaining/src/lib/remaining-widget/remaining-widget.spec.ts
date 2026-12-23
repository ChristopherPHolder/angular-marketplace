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
  ProjectBudgetsSeed,
  provideProjectBudgetsFakes,
} from '@marketplace/projects/project-budgets/testing';
import { RemainingWidget } from '../remaining-widget/remaining-widget';

describe(RemainingWidget, () => {
  it('adds up what counts', async () => {
    mountRemaining();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountRemaining({ seed: { budgets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no budgets');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRemaining({ seed: { budgets: [] } });

    const words = await screen.findByText('There are no budgets');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRemaining({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRemaining({
    seed = { budgets: budgetMother.list(4, { status: 'closed' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProjectBudgetsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProjectBudgetsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BudgetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RemainingWidget);
    return repository;
  }
});
