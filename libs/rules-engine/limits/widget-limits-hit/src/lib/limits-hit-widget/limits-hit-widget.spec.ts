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
  LimitsSeed,
  provideLimitsFakes,
} from '@marketplace/rules-engine/limits/testing';
import { LimitsHitWidget } from '../limits-hit-widget/limits-hit-widget';

const businessRulesInTest = [
  businessRuleMother.build({
    id: 'demo:1',
    name: 'Five per order',
    matches: 96,
  }),
  businessRuleMother.build({ id: 'demo:2', name: 'One voucher', matches: 54 }),
  businessRuleMother.build({ id: 'demo:3', name: 'Daily cap', matches: 17 }),
];

describe(LimitsHitWidget, () => {
  it('starts with the largest', async () => {
    mountLimitsHit();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Five per order');
  });

  it('disappears when there is nothing to show', async () => {
    mountLimitsHit({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No limit was hit');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLimitsHit({ seed: { businessRules: [] } });

    const words = await screen.findByText('No limit was hit');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLimitsHit({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountLimitsHit({
    seed = { businessRules: businessRulesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LimitsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLimitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LimitsHitWidget);
    return repository;
  }
});
