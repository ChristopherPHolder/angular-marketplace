import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { incidentMother } from '@marketplace/entities/incident/testing';
import { screen } from '@testing-library/dom';
import { IncidentCard } from './incident-card/incident-card';
import { IncidentHighlight } from './incident-highlight/incident-highlight';
import { IncidentLabel } from './incident-label/incident-label';
import { IncidentRow } from './incident-row/incident-row';
import { IncidentTile } from './incident-tile/incident-tile';
import { provideRouter } from '@angular/router';

describe('the views of an incident', () => {
  it('shows a card with a link to it', async () => {
    mount(IncidentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Open').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', IncidentRow],
    ['tile', IncidentTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(IncidentLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const incident = incidentMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'open' },

    startedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('incident', () => incident)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
