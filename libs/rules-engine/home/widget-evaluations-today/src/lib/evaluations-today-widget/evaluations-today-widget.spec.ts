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
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/rules-engine/home/testing';
import { EvaluationsTodayWidget } from '../evaluations-today-widget/evaluations-today-widget';

const businessRulesInTest = [
  businessRuleMother.build({
    id: 'demo:1',
    name: 'Free delivery',
    matches: 1280,
  }),
  businessRuleMother.build({
    id: 'demo:2',
    name: 'New seller check',
    matches: 640,
  }),
  businessRuleMother.build({
    id: 'demo:3',
    name: 'Night surcharge',
    matches: 215,
  }),
];

describe(EvaluationsTodayWidget, () => {
  it('starts with the largest', async () => {
    mountEvaluationsToday();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Free delivery');
  });

  it('disappears when there is nothing to show', async () => {
    mountEvaluationsToday({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No rule was evaluated');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountEvaluationsToday({ seed: { businessRules: [] } });

    const words = await screen.findByText('No rule was evaluated');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountEvaluationsToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountEvaluationsToday({
    seed = { businessRules: businessRulesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(EvaluationsTodayWidget);
    return repository;
  }
});
