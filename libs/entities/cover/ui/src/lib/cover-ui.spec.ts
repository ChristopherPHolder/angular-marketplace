import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { coverMother } from '@marketplace/entities/cover/testing';
import { screen } from '@testing-library/dom';
import { CoverCard } from './cover-card/cover-card';
import { CoverLabel } from './cover-label/cover-label';
import { CoverRow } from './cover-row/cover-row';
import { provideRouter } from '@angular/router';

describe('the views of a cover', () => {
  it('shows a card with a link to it', async () => {
    mount(CoverCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet: Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Offered').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', CoverRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect(
        (await screen.findAllByText('Comet: Eastmere')).length,
      ).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(CoverLabel);

    expect(await screen.findByText('Offered')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const cover = coverMother.build({
    ...{
      id: 'demo:1',
      product: 'Comet',
      userName: 'Eastmere',
      status: 'quoted',
    },

    premium: { amount: 120, currency: 'EUR' },
    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('cover', () => cover)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
