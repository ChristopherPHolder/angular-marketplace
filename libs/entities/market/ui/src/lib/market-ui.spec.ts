import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { marketMother } from '@marketplace/entities/market/testing';
import { screen } from '@testing-library/dom';
import { MarketCard } from './market-card/market-card';
import { MarketHeader } from './market-header/market-header';
import { MarketLabel } from './market-label/market-label';
import { MarketSkeleton } from './market-skeleton/market-skeleton';
import { MarketSummary } from './market-summary/market-summary';
import { MarketTile } from './market-tile/market-tile';
import { provideRouter } from '@angular/router';

describe('the views of a market', () => {
  it('shows a card with a link to it', async () => {
    mount(MarketCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Not open yet').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['tile', MarketTile]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('is the heading of its page', async () => {
    mount(MarketHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(MarketLabel);

    expect(await screen.findByText('Not open yet')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(MarketSummary);

    expect(await screen.findAllByText('Comet')).toBeTruthy();
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(MarketSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading markets');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const market = marketMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('market', () => market)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
