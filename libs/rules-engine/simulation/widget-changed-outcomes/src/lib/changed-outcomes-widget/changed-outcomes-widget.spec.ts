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
  SimulationSeed,
  provideSimulationFakes,
} from '@marketplace/rules-engine/simulation/testing';
import { ChangedOutcomesWidget } from '../changed-outcomes-widget/changed-outcomes-widget';

const businessRulesInTest = [
  businessRuleMother.build({
    id: 'demo:1',
    name: 'Stricter limits',
    matches: 120,
  }),
  businessRuleMother.build({
    id: 'demo:2',
    name: 'New fee table',
    matches: 85,
  }),
  businessRuleMother.build({
    id: 'demo:3',
    name: 'Softer returns',
    matches: 30,
  }),
];

describe(ChangedOutcomesWidget, () => {
  it('starts with the largest', async () => {
    mountChangedOutcomes();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Stricter limits');
  });

  it('disappears when there is nothing to show', async () => {
    mountChangedOutcomes({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No simulation ran yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountChangedOutcomes({ seed: { businessRules: [] } });

    const words = await screen.findByText('No simulation ran yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountChangedOutcomes({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountChangedOutcomes({
    seed = { businessRules: businessRulesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SimulationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSimulationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ChangedOutcomesWidget);
    return repository;
  }
});
