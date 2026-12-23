import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  PlansSeed,
  providePlansFakes,
} from '@marketplace/selling/plans/testing';
import { PlanUsageWidget } from '../plan-usage-widget/plan-usage-widget';

describe(PlanUsageWidget, () => {
  it('counts what there is', async () => {
    mountPlanUsage();
    const label = await screen.findByText('Live listings');

    await expect
      .poll(() => label.closest('ds-stat')?.textContent)
      .toContain('3');
  });

  function mountPlanUsage({
    seed = { listings: listingMother.list(3, { status: 'live' }) },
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
    TestBed.createComponent(PlanUsageWidget);
  }
});
