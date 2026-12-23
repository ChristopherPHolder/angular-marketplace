import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import {
  CostInputsSeed,
  provideCostInputsFakes,
} from '@marketplace/contract-pricing/cost-inputs/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MarginAtRiskWidget } from '../margin-at-risk-widget/margin-at-risk-widget';

describe(MarginAtRiskWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountMarginAtRisk();
    const slider = await screen.findByRole('slider', { name: 'Selling price' });
    const result = () =>
      screen.getByText('Margin').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '100000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountMarginAtRisk({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: CostInputsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCostInputsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MarginAtRiskWidget);
  }
});
