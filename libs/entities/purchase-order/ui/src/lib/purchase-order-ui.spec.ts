import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { purchaseOrderMother } from '@marketplace/entities/purchase-order/testing';
import { screen } from '@testing-library/dom';
import { PurchaseOrderCard } from './purchase-order-card/purchase-order-card';
import { PurchaseOrderHighlight } from './purchase-order-highlight/purchase-order-highlight';
import { PurchaseOrderLabel } from './purchase-order-label/purchase-order-label';
import { PurchaseOrderRow } from './purchase-order-row/purchase-order-row';
import { PurchaseOrderTile } from './purchase-order-tile/purchase-order-tile';
import { provideRouter } from '@angular/router';

describe('the views of a purchase order', () => {
  it('shows a card with a link to it', async () => {
    mount(PurchaseOrderCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', PurchaseOrderRow],
    ['tile', PurchaseOrderTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(PurchaseOrderLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const purchaseOrder = purchaseOrderMother.build({
    ...{ id: 'demo:1', number: 'Comet', status: 'draft' },

    total: { amount: 120, currency: 'EUR' },
    expectedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('purchaseOrder', () => purchaseOrder),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
