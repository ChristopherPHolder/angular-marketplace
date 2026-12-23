import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { HealthLightWidget } from '../health-light-widget/health-light-widget';

describe(HealthLightWidget, () => {
  it('counts what is there', async () => {
    mountHealthLight();

    expect(await screen.findByText('3 of 4')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountHealthLight();

    expect((await screen.findAllByText('Imports')).length).toBeGreaterThan(0);
  });

  function mountHealthLight(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(HealthLightWidget);
  }
});
