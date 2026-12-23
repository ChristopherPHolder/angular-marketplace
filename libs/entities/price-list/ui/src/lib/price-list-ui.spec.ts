import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { priceListMother } from '@marketplace/entities/price-list/testing';
import { screen } from '@testing-library/dom';
import { PriceListCard } from './price-list-card/price-list-card';
import { PriceListHighlight } from './price-list-highlight/price-list-highlight';
import { PriceListLabel } from './price-list-label/price-list-label';
import { PriceListRow } from './price-list-row/price-list-row';
import { PriceListTile } from './price-list-tile/price-list-tile';
import { provideRouter } from '@angular/router';

describe('the views of a price list', () => {
  it('shows a card with a link to it', async () => {
    mount(PriceListCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', PriceListRow],
    ['tile', PriceListTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(PriceListLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const priceList = priceListMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    validFrom: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('priceList', () => priceList)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
