import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlansSeed,
  providePlansFakes,
} from '@marketplace/recurring/plans/testing';
import { PlanMarginWidget } from '../plan-margin-widget/plan-margin-widget';

describe(PlanMarginWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountPlanMargin();
    const slider = await screen.findByRole('slider', { name: 'Monthly price' });
    const result = () =>
      screen.getByText('Margin a month').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '10000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountPlanMargin({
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
    TestBed.createComponent(PlanMarginWidget);
  }
});
