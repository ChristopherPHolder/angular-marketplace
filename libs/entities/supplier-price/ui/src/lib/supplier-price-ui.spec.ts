import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { supplierPriceMother } from '@marketplace/entities/supplier-price/testing';
import { screen } from '@testing-library/dom';
import { SupplierPriceCard } from './supplier-price-card/supplier-price-card';
import { SupplierPriceLabel } from './supplier-price-label/supplier-price-label';
import { SupplierPriceRow } from './supplier-price-row/supplier-price-row';
import { provideRouter } from '@angular/router';

describe('the views of a supplier price', () => {
  it('shows a card with a link to it', async () => {
    mount(SupplierPriceCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet, Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Asked for').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', SupplierPriceRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect(
        (await screen.findAllByText('Comet, Eastmere')).length,
      ).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(SupplierPriceLabel);

    expect(await screen.findByText('Asked for')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const supplierPrice = supplierPriceMother.build({
    ...{
      id: 'demo:1',
      itemName: 'Comet',
      supplierName: 'Eastmere',
      status: 'asked',
    },

    price: { amount: 120, currency: 'EUR' },
    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('supplierPrice', () => supplierPrice),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
