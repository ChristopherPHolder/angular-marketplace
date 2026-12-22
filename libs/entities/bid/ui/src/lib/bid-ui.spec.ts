import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { bidMother } from '@marketplace/entities/bid/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BidCard } from './bid-card/bid-card';
import { BidHeader } from './bid-header/bid-header';
import { BidHoverCard } from './bid-hover-card/bid-hover-card';
import { BidLabel } from './bid-label/bid-label';
import { BidPicker } from './bid-picker/bid-picker';
import { BidRow } from './bid-row/bid-row';
import { BidSkeleton } from './bid-skeleton/bid-skeleton';
import { BidSummary } from './bid-summary/bid-summary';
import { BidTile } from './bid-tile/bid-tile';

import { provideRouter } from '@angular/router';

describe('the views of a bid', () => {
  it('shows a card with a link to it', async () => {
    mount(BidCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Highest bid').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', BidRow],
    ['tile', BidTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(BidHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(BidLabel);

    expect(await screen.findByText('Highest bid')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(BidSummary);

    expect((await screen.findAllByText('Placed')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(BidHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const bids = [
      bidMother.build({
        id: 'demo:1',
        listingName: 'Comet',
        status: 'leading',
      }),
      bidMother.build({
        id: 'demo:2',
        listingName: 'Zephyr',
        status: 'leading',
      }),
    ];
    TestBed.createComponent(BidPicker, {
      bindings: [
        inputBinding('bids', () => bids),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(BidSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading bids');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const bid = bidMother.build({
    ...{ id: 'demo:1', listingName: 'Comet', status: 'leading' },

    amount: { amount: 120, currency: 'EUR' },
    placedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('bid', () => bid)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
