import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import {
  ContentEnrichmentSeed,
  provideContentEnrichmentFakes,
} from '@marketplace/catalog-ops/content-enrichment/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { LiftEstimateWidget } from '../lift-estimate-widget/lift-estimate-widget';

describe(LiftEstimateWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountLiftEstimate();
    const slider = await screen.findByRole('slider', { name: 'Views a month' });
    const result = () =>
      screen.getByText('Extra sales a month').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '1000000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountLiftEstimate({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ContentEnrichmentSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideContentEnrichmentFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(LiftEstimateWidget);
  }
});
