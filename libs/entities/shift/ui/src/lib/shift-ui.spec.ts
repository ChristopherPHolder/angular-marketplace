import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { shiftMother } from '@marketplace/entities/shift/testing';
import { screen } from '@testing-library/dom';
import { ShiftCard } from './shift-card/shift-card';
import { ShiftLabel } from './shift-label/shift-label';
import { ShiftRow } from './shift-row/shift-row';
import { provideRouter } from '@angular/router';

describe('the views of a shift', () => {
  it('shows a card with a link to it', async () => {
    mount(ShiftCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Nobody yet').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', ShiftRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(ShiftLabel);

    expect(await screen.findByText('Nobody yet')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const shift = shiftMother.build({
    ...{ id: 'demo:1', work: 'Comet', status: 'open' },

    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('shift', () => shift)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
