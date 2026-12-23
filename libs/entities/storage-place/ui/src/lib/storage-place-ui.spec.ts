import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { storagePlaceMother } from '@marketplace/entities/storage-place/testing';
import { screen } from '@testing-library/dom';
import { StoragePlaceCard } from './storage-place-card/storage-place-card';
import { StoragePlaceLabel } from './storage-place-label/storage-place-label';
import { StoragePlaceRow } from './storage-place-row/storage-place-row';
import { StoragePlaceTile } from './storage-place-tile/storage-place-tile';
import { provideRouter } from '@angular/router';

describe('the views of a storage place', () => {
  it('shows a card with a link to it', async () => {
    mount(StoragePlaceCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('In use').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', StoragePlaceRow],
    ['tile', StoragePlaceTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(StoragePlaceLabel);

    expect(await screen.findByText('In use')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const storagePlace = storagePlaceMother.build({
    ...{ id: 'demo:1', code: 'Comet', status: 'open' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('storagePlace', () => storagePlace),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
