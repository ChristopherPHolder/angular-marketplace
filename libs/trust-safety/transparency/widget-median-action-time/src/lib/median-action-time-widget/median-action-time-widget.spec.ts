import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MedianActionTimeWidget } from '../median-action-time-widget/median-action-time-widget';

describe(MedianActionTimeWidget, () => {
  it('names every fact', async () => {
    mountMedianActionTime();

    expect(await screen.findAllByRole('rowheader')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountMedianActionTime();

    expect(
      (await screen.findAllByText('Illegal goods')).length,
    ).toBeGreaterThan(0);
  });

  function mountMedianActionTime(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MedianActionTimeWidget);
  }
});
