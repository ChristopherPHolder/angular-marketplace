import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { claimMother } from '@marketplace/entities/claim/testing';
import { screen } from '@testing-library/dom';
import { ClaimCard } from './claim-card/claim-card';
import { ClaimHighlight } from './claim-highlight/claim-highlight';
import { ClaimLabel } from './claim-label/claim-label';
import { ClaimRow } from './claim-row/claim-row';
import { ClaimTile } from './claim-tile/claim-tile';
import { provideRouter } from '@angular/router';

describe('the views of a claim', () => {
  it('shows a card with a link to it', async () => {
    mount(ClaimCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Open').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ClaimRow],
    ['tile', ClaimTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ClaimLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const claim = claimMother.build({
    ...{ id: 'demo:1', subject: 'Comet', status: 'open' },

    amount: { amount: 120, currency: 'EUR' },
    openedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('claim', () => claim)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
