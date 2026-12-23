import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { carrierMother } from '@marketplace/entities/carrier/testing';
import { screen } from '@testing-library/dom';
import { CarrierCard } from './carrier-card/carrier-card';
import { CarrierLabel } from './carrier-label/carrier-label';
import { CarrierRow } from './carrier-row/carrier-row';
import { provideRouter } from '@angular/router';

describe('the views of a carrier', () => {
  it('shows a card with a link to it', async () => {
    mount(CarrierCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Being set up').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', CarrierRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(CarrierLabel);

    expect(await screen.findByText('Being set up')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const carrier = carrierMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'setup' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('carrier', () => carrier)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
