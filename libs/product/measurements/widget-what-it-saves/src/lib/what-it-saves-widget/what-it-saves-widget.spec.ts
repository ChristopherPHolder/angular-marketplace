import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MeasurementsSeed,
  provideMeasurementsFakes,
} from '@marketplace/product/measurements/testing';
import { WhatItSavesWidget } from '../what-it-saves-widget/what-it-saves-widget';

describe(WhatItSavesWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountWhatItSaves();
    const slider = await screen.findByRole('slider', {
      name: 'Energy saved a year in kWh',
    });
    const result = () =>
      screen.getByText('Saved over the years').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '2000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountWhatItSaves({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: MeasurementsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMeasurementsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(WhatItSavesWidget);
  }
});
