import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import {
  EligibilitySeed,
  provideEligibilityFakes,
} from '@marketplace/rules-engine/eligibility/testing';
import { RuleReachWidget } from '../rule-reach-widget/rule-reach-widget';

const businessRulesInTest = [
  businessRuleMother.build({
    id: 'demo:1',
    name: 'Verified sellers',
    matches: 870,
  }),
  businessRuleMother.build({ id: 'demo:2', name: 'Adults only', matches: 520 }),
  businessRuleMother.build({
    id: 'demo:3',
    name: 'Local buyers',
    matches: 190,
  }),
];

describe(RuleReachWidget, () => {
  it('says which was the highest', async () => {
    mountRuleReach();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Verified sellers');
  });

  it('has every number in its table', async () => {
    mountRuleReach();
    const table = within(await screen.findByRole('table', { name: 'Reached' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountRuleReach({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No rule reaches anybody');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRuleReach({ seed: { businessRules: [] } });

    const words = await screen.findByText('No rule reaches anybody');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRuleReach({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRuleReach({
    seed = { businessRules: businessRulesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EligibilitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEligibilityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RuleReachWidget);
    return repository;
  }
});
