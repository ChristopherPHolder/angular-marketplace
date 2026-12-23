import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { partnerMother } from '@marketplace/entities/partner/testing';
import { screen } from '@testing-library/dom';
import { PartnerCard } from './partner-card/partner-card';
import { PartnerHighlight } from './partner-highlight/partner-highlight';
import { PartnerLabel } from './partner-label/partner-label';
import { PartnerRow } from './partner-row/partner-row';
import { PartnerTile } from './partner-tile/partner-tile';
import { provideRouter } from '@angular/router';

describe('the views of a partner', () => {
  it('shows a card with a link to it', async () => {
    mount(PartnerCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Wants to join').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', PartnerRow],
    ['tile', PartnerTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(PartnerLabel);

    expect(await screen.findByText('Wants to join')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const partner = partnerMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'applied' },

    earned: { amount: 120, currency: 'EUR' },
    joinedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('partner', () => partner)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
