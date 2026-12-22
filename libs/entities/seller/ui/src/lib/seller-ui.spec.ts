import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { screen } from '@testing-library/dom';
import { SellerCard } from './seller-card/seller-card';
import { SellerLabel } from './seller-label/seller-label';
import { SellerSkeleton } from './seller-skeleton/seller-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a seller', () => {
  it('shows a card with a link to it', async () => {
    mount(SellerCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Waiting for approval').length).toBeGreaterThan(
      0,
    );
  });

  it('says where it stands', async () => {
    mount(SellerLabel);

    expect(await screen.findByText('Waiting for approval')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(SellerCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-seller-label')).toBeNull();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(SellerSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading sellers');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const seller = sellerMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'pending' },
    ...(isUsual && { status: 'active' }),

    joinedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('seller', () => seller)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
