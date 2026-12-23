import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { auctionSaleMother } from '@marketplace/entities/auction-sale/testing';
import { screen } from '@testing-library/dom';
import { AuctionSaleCard } from './auction-sale-card/auction-sale-card';
import { AuctionSaleLabel } from './auction-sale-label/auction-sale-label';
import { AuctionSaleRow } from './auction-sale-row/auction-sale-row';
import { provideRouter } from '@angular/router';

describe('the views of an auction', () => {
  it('shows a card with a link to it', async () => {
    mount(AuctionSaleCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', AuctionSaleRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(AuctionSaleLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const auctionSale = auctionSaleMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'planned' },

    total: { amount: 120, currency: 'EUR' },
    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('auctionSale', () => auctionSale)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
