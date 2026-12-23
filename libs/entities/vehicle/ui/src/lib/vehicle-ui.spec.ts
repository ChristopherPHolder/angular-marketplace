import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { vehicleMother } from '@marketplace/entities/vehicle/testing';
import { screen } from '@testing-library/dom';
import { VehicleCard } from './vehicle-card/vehicle-card';
import { VehicleLabel } from './vehicle-label/vehicle-label';
import { VehicleRow } from './vehicle-row/vehicle-row';
import { VehicleTile } from './vehicle-tile/vehicle-tile';
import { provideRouter } from '@angular/router';

describe('the views of a vehicle', () => {
  it('shows a card with a link to it', async () => {
    mount(VehicleCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Ready').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', VehicleRow],
    ['tile', VehicleTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(VehicleLabel);

    expect(await screen.findByText('Ready')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const vehicle = vehicleMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'ready' },

    inspectionDueAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('vehicle', () => vehicle)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
