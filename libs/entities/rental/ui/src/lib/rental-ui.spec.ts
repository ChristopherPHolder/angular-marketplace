import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { rentalMother } from '@marketplace/entities/rental/testing';
import { screen } from '@testing-library/dom';
import { RentalCard } from './rental-card/rental-card';
import { RentalHighlight } from './rental-highlight/rental-highlight';
import { RentalLabel } from './rental-label/rental-label';
import { RentalRow } from './rental-row/rental-row';
import { RentalTile } from './rental-tile/rental-tile';
import { provideRouter } from '@angular/router';

describe('the views of a rental', () => {
  it('shows a card with a link to it', async () => {
    mount(RentalCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet: Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Reserved').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', RentalRow],
    ['tile', RentalTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect(
      (await screen.findAllByText('Comet: Eastmere')).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(RentalLabel);

    expect(await screen.findByText('Reserved')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const rental = rentalMother.build({
    ...{
      id: 'demo:1',
      assetName: 'Comet',
      userName: 'Eastmere',
      status: 'reserved',
    },

    price: { amount: 120, currency: 'EUR' },
    from: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('rental', () => rental)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
