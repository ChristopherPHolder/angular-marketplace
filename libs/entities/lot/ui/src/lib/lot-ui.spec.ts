import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { lotMother } from '@marketplace/entities/lot/testing';
import { screen } from '@testing-library/dom';
import { LotCard } from './lot-card/lot-card';
import { LotLabel } from './lot-label/lot-label';
import { LotRow } from './lot-row/lot-row';
import { LotTile } from './lot-tile/lot-tile';
import { provideRouter } from '@angular/router';

describe('the views of a lot', () => {
  it('shows a card with a link to it', async () => {
    mount(LotCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Being described').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', LotRow],
    ['tile', LotTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(LotLabel);

    expect(await screen.findByText('Being described')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const lot = lotMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },

    startingPrice: { amount: 120, currency: 'EUR' },
    closesAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('lot', () => lot)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
