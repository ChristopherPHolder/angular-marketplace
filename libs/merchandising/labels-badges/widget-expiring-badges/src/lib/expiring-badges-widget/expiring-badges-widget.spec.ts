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
  LabelsBadgesSeed,
  provideLabelsBadgesFakes,
} from '@marketplace/merchandising/labels-badges/testing';
import { ExpiringBadgesWidget } from '../expiring-badges-widget/expiring-badges-widget';

describe(ExpiringBadgesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountExpiringBadges({ options: { count: 2 } });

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
    mountExpiringBadges({ label: 'In a tab' });

    await screen.findAllByText(businessRuleMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Badges to renew' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountExpiringBadges({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No badge is running out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExpiringBadges({ seed: { businessRules: [] } });

    const words = await screen.findByText('No badge is running out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExpiringBadges({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExpiringBadges();

    expect(
      (await screen.findAllByText(businessRuleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountExpiringBadges({
    seed = {
      businessRules: businessRuleMother.list(4, {
        status: 'live',
        validFrom: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LabelsBadgesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLabelsBadgesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExpiringBadgesWidget);
    return repository;
  }
});
