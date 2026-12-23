import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ResaleSeed,
  provideResaleFakes,
} from '@marketplace/repairs/resale/testing';
import { ResaleValueWidget } from '../resale-value-widget/resale-value-widget';

describe(ResaleValueWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountResaleValue();
    const slider = await screen.findByRole('slider', {
      name: 'Price of a new one',
    });
    const result = () =>
      screen.getByText('What is left').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '5000' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountResaleValue({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ResaleSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideResaleFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ResaleValueWidget);
  }
});
