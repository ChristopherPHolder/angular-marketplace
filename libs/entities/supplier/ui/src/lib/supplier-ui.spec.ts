import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { supplierMother } from '@marketplace/entities/supplier/testing';
import { screen } from '@testing-library/dom';
import { SupplierCard } from './supplier-card/supplier-card';
import { SupplierHighlight } from './supplier-highlight/supplier-highlight';
import { SupplierLabel } from './supplier-label/supplier-label';
import { SupplierRow } from './supplier-row/supplier-row';
import { SupplierTile } from './supplier-tile/supplier-tile';
import { provideRouter } from '@angular/router';

describe('the views of a supplier', () => {
  it('shows a card with a link to it', async () => {
    mount(SupplierCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Proposed').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', SupplierRow],
    ['tile', SupplierTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(SupplierLabel);

    expect(await screen.findByText('Proposed')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const supplier = supplierMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'proposed' },

    since: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('supplier', () => supplier)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
