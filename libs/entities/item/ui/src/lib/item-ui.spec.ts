import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { itemMother } from '@marketplace/entities/item/testing';
import { screen } from '@testing-library/dom';
import { ItemCard } from './item-card/item-card';
import { ItemLabel } from './item-label/item-label';
import { ItemRow } from './item-row/item-row';
import { ItemSkeleton } from './item-skeleton/item-skeleton';
import { ItemTile } from './item-tile/item-tile';
import { provideRouter } from '@angular/router';

describe('the views of an item', () => {
  it('shows a card with a link to it', async () => {
    mount(ItemCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ItemRow],
    ['tile', ItemTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ItemLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ItemSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading items');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const item = itemMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    price: { amount: 120, currency: 'EUR' },
    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('item', () => item)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
