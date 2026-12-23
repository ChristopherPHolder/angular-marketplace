import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  TiersProgramSeed,
  provideTiersProgramFakes,
} from '@marketplace/rewards/tiers-program/testing';
import { PerkUseWidget } from '../perk-use-widget/perk-use-widget';

const plansInTest = [
  planMother.build({ id: 'demo:1', name: 'Bronze', subscribers: 900 }),
  planMother.build({ id: 'demo:2', name: 'Silver', subscribers: 310 }),
  planMother.build({ id: 'demo:3', name: 'Gold', subscribers: 75 }),
];

describe(PerkUseWidget, () => {
  it('starts with the largest', async () => {
    mountPerkUse();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Bronze');
  });

  it('disappears when there is nothing to show', async () => {
    mountPerkUse({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No levels yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPerkUse({ seed: { plans: [] } });

    const words = await screen.findByText('No levels yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPerkUse({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPerkUse({
    seed = { plans: plansInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TiersProgramSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTiersProgramFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PerkUseWidget);
    return repository;
  }
});
