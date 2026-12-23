import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { TrafficCoveredWidget } from '../traffic-covered-widget/traffic-covered-widget';

describe(TrafficCoveredWidget, () => {
  it('weighs all parts the same', async () => {
    mountTrafficCovered();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('57');
  });

  it('says what matters', async () => {
    mountTrafficCovered();

    expect((await screen.findAllByText('Partly')).length).toBeGreaterThan(0);
  });

  function mountTrafficCovered(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TrafficCoveredWidget);
  }
});
