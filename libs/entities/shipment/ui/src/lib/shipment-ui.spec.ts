import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { shipmentMother } from '@marketplace/entities/shipment/testing';
import { screen } from '@testing-library/dom';
import { ShipmentCard } from './shipment-card/shipment-card';
import { ShipmentLabel } from './shipment-label/shipment-label';
import { ShipmentSkeleton } from './shipment-skeleton/shipment-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a delivery', () => {
  it('shows a card with a link to it', async () => {
    mount(ShipmentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Being prepared').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(ShipmentLabel);

    expect(await screen.findByText('Being prepared')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ShipmentSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading deliveries');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const shipment = shipmentMother.build({
    ...{ id: 'demo:1', trackingNumber: 'Comet', status: 'preparing' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('shipment', () => shipment)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
