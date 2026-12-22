import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { offerMother } from '@marketplace/entities/offer/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { OfferCard } from './offer-card/offer-card';
import { OfferHeader } from './offer-header/offer-header';
import { OfferHoverCard } from './offer-hover-card/offer-hover-card';
import { OfferLabel } from './offer-label/offer-label';
import { OfferPicker } from './offer-picker/offer-picker';
import { OfferRow } from './offer-row/offer-row';
import { OfferSkeleton } from './offer-skeleton/offer-skeleton';
import { OfferSummary } from './offer-summary/offer-summary';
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

  it.each<[string, Type<unknown>]>([
    ['row', OfferRow],
    ['tile', OfferTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(OfferHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(OfferLabel);

    expect(await screen.findByText('Waiting for an answer')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(OfferSummary);

    expect((await screen.findAllByText('Made')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(OfferHoverCard);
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
    const offers = [
      offerMother.build({ id: 'demo:1', listingName: 'Comet', status: 'open' }),
      offerMother.build({
        id: 'demo:2',
        listingName: 'Zephyr',
        status: 'open',
      }),
    ];
    TestBed.createComponent(OfferPicker, {
      bindings: [
        inputBinding('offers', () => offers),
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
