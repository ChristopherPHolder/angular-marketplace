import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import { screen } from '@testing-library/dom';
import { QuoteCard } from './quote-card/quote-card';
import { QuoteLabel } from './quote-label/quote-label';
import { QuoteSkeleton } from './quote-skeleton/quote-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a quote', () => {
  it('shows a card with a link to it', async () => {
    mount(QuoteCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Requested').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(QuoteLabel);

    expect(await screen.findByText('Requested')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(QuoteSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading quotes');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const quote = quoteMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'requested' },

    total: { amount: 120, currency: 'EUR' },
    createdAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('quote', () => quote)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
