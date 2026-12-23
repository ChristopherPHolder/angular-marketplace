import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { rateCardMother } from '@marketplace/entities/rate-card/testing';
import { screen } from '@testing-library/dom';
import { RateCardCard } from './rate-card-card/rate-card-card';
import { RateCardHighlight } from './rate-card-highlight/rate-card-highlight';
import { RateCardLabel } from './rate-card-label/rate-card-label';
import { RateCardRow } from './rate-card-row/rate-card-row';
import { RateCardTile } from './rate-card-tile/rate-card-tile';
import { provideRouter } from '@angular/router';

describe('the views of a rate card', () => {
  it('shows a card with a link to it', async () => {
    mount(RateCardCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', RateCardRow],
    ['tile', RateCardTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(RateCardLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const rateCard = rateCardMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    base: { amount: 120, currency: 'EUR' },
    validFrom: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('rateCard', () => rateCard)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
