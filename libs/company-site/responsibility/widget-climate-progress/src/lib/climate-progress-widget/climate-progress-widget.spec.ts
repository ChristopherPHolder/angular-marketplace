import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideResponsibilityFakes } from '@marketplace/company-site/responsibility/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { metricMother } from '@marketplace/entities/metric/testing';
import { ClimateProgressWidget } from '../climate-progress-widget/climate-progress-widget';

describe(ClimateProgressWidget, () => {
  it('says how much is left', async () => {
    mountClimateProgress({ options: { target: 47 } });
    const bar = await screen.findByRole('progressbar');

    expect(bar.getAttribute('aria-valuemax')).toBe('47');
    expect(screen.getByText(/to go/).textContent).toMatch(/\b5\b/);
  });

  function mountClimateProgress({ ...placed }: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideResponsibilityFakes({
          metrics: metricMother.list(4, { value: 42 }),
        }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ClimateProgressWidget);
  }
});
