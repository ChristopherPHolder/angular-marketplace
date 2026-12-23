import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TimeClockSeed,
  provideTimeClockFakes,
} from '@marketplace/staff/time-clock/testing';
import { ClockInWidget } from '../clock-in-widget/clock-in-widget';

describe(ClockInWidget, () => {
  it('leads to the page where it happens', async () => {
    mountClockIn();

    const link = await screen.findByRole('link', { name: 'Open my hours' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/staff/time-clock');
  });

  it('says what matters', async () => {
    mountClockIn();

    expect(
      (await screen.findAllByRole('link', { name: 'Open my hours' })).length,
    ).toBeGreaterThan(0);
  });

  function mountClockIn({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: TimeClockSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTimeClockFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ClockInWidget);
  }
});
