import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SupplierChangesSeed,
  provideSupplierChangesFakes,
} from '@marketplace/sourcing/supplier-changes/testing';
import { TurnaroundTimeWidget } from '../turnaround-time-widget/turnaround-time-widget';

describe(TurnaroundTimeWidget, () => {
  it('works it out again when somebody changes a number', async () => {
    mountTurnaroundTime();
    const slider = await screen.findByRole('slider', {
      name: 'Changes waiting',
    });
    const result = () =>
      screen.getByText('Working days').nextElementSibling?.textContent;
    const before = result();

    fireEvent.input(slider, { target: { value: '500' } });

    await expect.poll(result).not.toBe(before);
  });

  function mountTurnaroundTime({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SupplierChangesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplierChangesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TurnaroundTimeWidget);
  }
});
