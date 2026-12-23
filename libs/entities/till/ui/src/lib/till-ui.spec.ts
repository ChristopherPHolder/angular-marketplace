import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { tillMother } from '@marketplace/entities/till/testing';
import { screen } from '@testing-library/dom';
import { TillCard } from './till-card/till-card';
import { TillLabel } from './till-label/till-label';
import { TillRow } from './till-row/till-row';
import { TillTile } from './till-tile/till-tile';
import { provideRouter } from '@angular/router';

describe('the views of a till', () => {
  it('shows a card with a link to it', async () => {
    mount(TillCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Closed').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', TillRow],
    ['tile', TillTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(TillLabel);

    expect(await screen.findByText('Closed')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const till = tillMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'closed' },

    expected: { amount: 120, currency: 'EUR' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('till', () => till)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
