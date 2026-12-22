import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { addressMother } from '@marketplace/entities/address/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AddressCard } from './address-card/address-card';
import { AddressHeader } from './address-header/address-header';
import { AddressHoverCard } from './address-hover-card/address-hover-card';
import { AddressPicker } from './address-picker/address-picker';
import { AddressRow } from './address-row/address-row';
import { AddressSkeleton } from './address-skeleton/address-skeleton';
import { AddressSummary } from './address-summary/address-summary';
import { AddressTile } from './address-tile/address-tile';

import { provideRouter } from '@angular/router';

describe('the views of an address', () => {
  it('shows a card with a link to it', async () => {
    mount(AddressCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet, Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
  });

  it.each<[string, Type<unknown>]>([
    ['row', AddressRow],
    ['tile', AddressTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect(
      (await screen.findAllByText('Comet, Eastmere')).length,
    ).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(AddressHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet, Eastmere' }),
    ).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(AddressSummary);

    expect(await screen.findAllByText('Comet')).toBeTruthy();
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(AddressHoverCard);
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
    const addresses = [
      addressMother.build({ id: 'demo:1', street: 'Comet', city: 'Eastmere' }),
      addressMother.build({ id: 'demo:2', street: 'Zephyr', city: 'Eastmere' }),
    ];
    TestBed.createComponent(AddressPicker, {
      bindings: [
        inputBinding('addresses', () => addresses),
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
    TestBed.createComponent(AddressSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading addresses');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const address = addressMother.build({
    ...{ id: 'demo:1', street: 'Comet', city: 'Eastmere' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('address', () => address)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
