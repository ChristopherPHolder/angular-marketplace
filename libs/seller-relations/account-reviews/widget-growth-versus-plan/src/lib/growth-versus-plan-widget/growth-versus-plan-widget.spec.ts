import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { GrowthVersusPlanWidget } from '../growth-versus-plan-widget/growth-versus-plan-widget';

describe(GrowthVersusPlanWidget, () => {
  it('names every fact', async () => {
    mountGrowthVersusPlan();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountGrowthVersusPlan();

    expect(
      (await screen.findAllByText('Planned growth')).length,
    ).toBeGreaterThan(0);
  });

  function mountGrowthVersusPlan(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(GrowthVersusPlanWidget);
  }
});
