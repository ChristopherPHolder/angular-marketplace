import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { deliveryAreaMother } from '@marketplace/entities/delivery-area/testing';
import { screen } from '@testing-library/dom';
import { DeliveryAreaCard } from './delivery-area-card/delivery-area-card';
import { DeliveryAreaLabel } from './delivery-area-label/delivery-area-label';
import { DeliveryAreaRow } from './delivery-area-row/delivery-area-row';
import { DeliveryAreaTile } from './delivery-area-tile/delivery-area-tile';
import { provideRouter } from '@angular/router';

describe('the views of a delivery area', () => {
  it('shows a card with a link to it', async () => {
    mount(DeliveryAreaCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Served').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', DeliveryAreaRow],
    ['tile', DeliveryAreaTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(DeliveryAreaLabel);

    expect(await screen.findByText('Served')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const deliveryArea = deliveryAreaMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'active' },

    fee: { amount: 120, currency: 'EUR' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('deliveryArea', () => deliveryArea),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
