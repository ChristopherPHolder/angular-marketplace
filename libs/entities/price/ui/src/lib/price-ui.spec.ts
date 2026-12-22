import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { priceMother } from '@marketplace/entities/price/testing';
import { screen } from '@testing-library/dom';
import { PriceLabel } from './price-label/price-label';
import { provideRouter } from '@angular/router';

describe('the views of a price', () => {
  it('says what it is in a line of text', async () => {
    mount(PriceLabel, undefined);

    expect(await screen.findByText('€120')).toBeTruthy();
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
