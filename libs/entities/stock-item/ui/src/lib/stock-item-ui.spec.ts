import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { stockItemMother } from '@marketplace/entities/stock-item/testing';
import { screen } from '@testing-library/dom';
import { StockItemCard } from './stock-item-card/stock-item-card';
import { StockItemHighlight } from './stock-item-highlight/stock-item-highlight';
import { StockItemLabel } from './stock-item-label/stock-item-label';
import { StockItemRow } from './stock-item-row/stock-item-row';
import { StockItemTile } from './stock-item-tile/stock-item-tile';
import { provideRouter } from '@angular/router';

describe('the views of a stock item', () => {
  it('shows a card with a link to it', async () => {
    mount(StockItemCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Available').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', StockItemRow],
    ['tile', StockItemTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(StockItemLabel);

    expect(await screen.findByText('Available')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const stockItem = stockItemMother.build({
    ...{ id: 'demo:1', itemName: 'Comet', status: 'available' },

    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('stockItem', () => stockItem)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
