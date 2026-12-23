import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ServiceLevelsSeed,
  provideServiceLevelsFakes,
} from '@marketplace/seller-success/service-levels/testing';
import { ResponseTimeWidget } from '../response-time-widget/response-time-widget';

describe(ResponseTimeWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountResponseTime();
    const slider = await screen.findByRole('slider', {
      name: 'Hours until you answer',
    });
    const result = () =>
      screen.getByText('Hours spent waiting').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '96' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountResponseTime({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ServiceLevelsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideServiceLevelsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ResponseTimeWidget);
  }
});
