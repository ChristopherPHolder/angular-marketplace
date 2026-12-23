import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { bidderMother } from '@marketplace/entities/bidder/testing';
import { screen } from '@testing-library/dom';
import { BidderCard } from './bidder-card/bidder-card';
import { BidderLabel } from './bidder-label/bidder-label';
import { BidderRow } from './bidder-row/bidder-row';
import { provideRouter } from '@angular/router';

describe('the views of a bidder', () => {
  it('shows a card with a link to it', async () => {
    mount(BidderCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('To check').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', BidderRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(BidderLabel);

    expect(await screen.findByText('To check')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(BidderCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-bidder-label')).toBeNull();
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const bidder = bidderMother.build({
    ...{ id: 'demo:1', paddle: 'Comet', status: 'registered' },
    ...(isUsual && { status: 'approved' }),

    registeredAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('bidder', () => bidder)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
