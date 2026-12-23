import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  BudgetsSeed,
  provideBudgetsFakes,
} from '@marketplace/advertising/budgets/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import { BudgetLeftWidget } from '../budget-left-widget/budget-left-widget';

describe(BudgetLeftWidget, () => {
  it('says how much is left', async () => {
    mountBudgetLeft({ options: { target: 55 } });
    const bar = await screen.findByRole('progressbar');

    expect(bar.getAttribute('aria-valuemax')).toBe('55');
    expect(screen.getByText(/left/).textContent).toMatch(/\b5\b/);
  });

  it('disappears when there is nothing to show', async () => {
    mountBudgetLeft({
      seed: { campaigns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No campaign is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBudgetLeft({ seed: { campaigns: [] } });

    const words = await screen.findByText('No campaign is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBudgetLeft({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBudgetLeft();

    expect((await screen.findAllByText(/50/)).length).toBeGreaterThan(0);
  });

  function mountBudgetLeft({
    seed = {
      campaigns: campaignMother.list(4, {
        status: 'running',
        budget: { amount: 200, currency: 'EUR' },
        spent: { amount: 100, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BudgetsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBudgetsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BudgetLeftWidget);
    return repository;
  }
});
