import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { addressMother } from '@marketplace/entities/address/testing';
import { screen } from '@testing-library/dom';
import { AddressCard } from './address-card/address-card';
import { AddressLabel } from './address-label/address-label';
import { AddressSkeleton } from './address-skeleton/address-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of an address', () => {
  it('shows a card with a link to it', async () => {
    mount(AddressCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet, Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
  });

  it('says what it is in a line of text', async () => {
    mount(AddressLabel, 'somewhere');

    expect(await screen.findByText('Comet, Eastmere')).toBeTruthy();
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
