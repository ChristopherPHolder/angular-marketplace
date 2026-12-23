import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { stockMovementMother } from '@marketplace/entities/stock-movement/testing';
import { screen } from '@testing-library/dom';
import { StockMovementCard } from './stock-movement-card/stock-movement-card';
import { StockMovementHighlight } from './stock-movement-highlight/stock-movement-highlight';
import { StockMovementLabel } from './stock-movement-label/stock-movement-label';
import { StockMovementRow } from './stock-movement-row/stock-movement-row';
import { StockMovementTile } from './stock-movement-tile/stock-movement-tile';
import { provideRouter } from '@angular/router';

describe('the views of a stock movement', () => {
  it('shows a card with a link to it', async () => {
    mount(StockMovementCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', StockMovementRow],
    ['tile', StockMovementTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(StockMovementLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const stockMovement = stockMovementMother.build({
    ...{ id: 'demo:1', stockItemName: 'Comet', status: 'planned' },

    movedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('stockMovement', () => stockMovement),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
