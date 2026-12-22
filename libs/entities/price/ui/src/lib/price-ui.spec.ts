import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { priceMother } from '@marketplace/entities/price/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PriceCard } from './price-card/price-card';
import { PriceHeader } from './price-header/price-header';
import { PriceHoverCard } from './price-hover-card/price-hover-card';
import { PricePicker } from './price-picker/price-picker';
import { PriceRow } from './price-row/price-row';
import { PriceSkeleton } from './price-skeleton/price-skeleton';
import { PriceSummary } from './price-summary/price-summary';
import { PriceTile } from './price-tile/price-tile';

import { provideRouter } from '@angular/router';

describe('the views of a price', () => {
  it('shows a card with a link to it', async () => {
    mount(PriceCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
  });

  it.each<[string, Type<unknown>]>([
    ['row', PriceRow],
    ['tile', PriceTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(PriceHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(PriceSummary);

    expect(await screen.findAllByText('Comet')).toBeTruthy();
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(PriceHoverCard);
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
    const prices = [
      priceMother.build({ id: 'demo:1', note: 'Comet' }),
      priceMother.build({ id: 'demo:2', note: 'Zephyr' }),
    ];
    TestBed.createComponent(PricePicker, {
      bindings: [
        inputBinding('prices', () => prices),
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
    TestBed.createComponent(PriceSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading prices');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const price = priceMother.build({
    ...{ id: 'demo:1', note: 'Comet' },

    amount: { amount: 120, currency: 'EUR' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('price', () => price)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
