import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { assetMother } from '@marketplace/entities/asset/testing';
import { screen } from '@testing-library/dom';
import { AssetCard } from './asset-card/asset-card';
import { AssetHighlight } from './asset-highlight/asset-highlight';
import { AssetLabel } from './asset-label/asset-label';
import { AssetRow } from './asset-row/asset-row';
import { AssetTile } from './asset-tile/asset-tile';
import { provideRouter } from '@angular/router';

describe('the views of a thing to lend', () => {
  it('shows a card with a link to it', async () => {
    mount(AssetCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Available').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', AssetRow],
    ['tile', AssetTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(AssetLabel);

    expect(await screen.findByText('Available')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const asset = assetMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'available' },

    dayRate: { amount: 120, currency: 'EUR' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('asset', () => asset)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
