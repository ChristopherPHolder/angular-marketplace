import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { offerMother } from '@marketplace/entities/offer/testing';
import { screen } from '@testing-library/dom';
import { OfferCard } from './offer-card/offer-card';
import { OfferLabel } from './offer-label/offer-label';
import { OfferSkeleton } from './offer-skeleton/offer-skeleton';
import { OfferTile } from './offer-tile/offer-tile';
import { provideRouter } from '@angular/router';

describe('the views of an offer', () => {
  it('shows a card with a link to it', async () => {
    mount(OfferCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Waiting for an answer').length).toBeGreaterThan(
      0,
    );
  });

  it.each<[string, Type<unknown>]>([['tile', OfferTile]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(OfferLabel);

    expect(await screen.findByText('Waiting for an answer')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(OfferSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading offers');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const offer = offerMother.build({
    ...{ id: 'demo:1', listingName: 'Comet', status: 'open' },

    amount: { amount: 120, currency: 'EUR' },
    madeAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('offer', () => offer)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
