import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlansSeed,
  providePlansFakes,
} from '@marketplace/product/plans/testing';
import { PlanComparisonWidget } from '../plan-comparison-widget/plan-comparison-widget';

describe(PlanComparisonWidget, () => {
  it('goes on with the one somebody takes', async () => {
    mountPlanComparison();

    const links = await screen.findAllByRole('link', {
      name: 'Take this plan',
    });
    expect(links).toHaveLength(3);
    await expect
      .poll(() =>
        new URL(
          links[1].getAttribute('href') ?? '',
          'https://market.example',
        ).searchParams.get('plan'),
      )
      .toBe('Standard');
  });

  it('ticks off what is in which one', async () => {
    mountPlanComparison({ design: 'table' });

    const row = await screen.findByRole('row', { name: /^Three people/ });
    expect(
      [...row.querySelectorAll('ds-icon')].map(
        (icon) =>
          icon.getAttribute('aria-label') ??
          icon.querySelector('[aria-label]')?.getAttribute('aria-label'),
      ),
    ).toEqual(['No', 'Yes', 'No']);
  });

  it.each(['columns', 'table'])('says what matters as “%s”', async (design) => {
    mountPlanComparison({ design });

    expect((await screen.findAllByText('Light')).length).toBeGreaterThan(0);
  });

  function mountPlanComparison({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: PlansSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePlansFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PlanComparisonWidget);
  }
});
