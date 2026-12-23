import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import {
  RuleApprovalsSeed,
  provideRuleApprovalsFakes,
} from '@marketplace/rules-engine/rule-approvals/testing';
import { StaleReviewsWidget } from '../stale-reviews-widget/stale-reviews-widget';

describe(StaleReviewsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountStaleReviews({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(businessRuleMother.list(4).map((one) => one.name)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountStaleReviews({ label: 'In a tab' });

    await screen.findAllByText(businessRuleMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Reviews gone stale' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountStaleReviews({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No review is stale');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStaleReviews({ seed: { businessRules: [] } });

    const words = await screen.findByText('No review is stale');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStaleReviews({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountStaleReviews();

    expect(
      (await screen.findAllByText(businessRuleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountStaleReviews({
    seed = {
      businessRules: businessRuleMother.list(4, {
        status: 'testing',
        validFrom: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RuleApprovalsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRuleApprovalsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StaleReviewsWidget);
    return repository;
  }
});
