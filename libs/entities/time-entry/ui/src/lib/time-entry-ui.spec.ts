import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { timeEntryMother } from '@marketplace/entities/time-entry/testing';
import { screen } from '@testing-library/dom';
import { TimeEntryCard } from './time-entry-card/time-entry-card';
import { TimeEntryHighlight } from './time-entry-highlight/time-entry-highlight';
import { TimeEntryLabel } from './time-entry-label/time-entry-label';
import { TimeEntryRow } from './time-entry-row/time-entry-row';
import { TimeEntryTile } from './time-entry-tile/time-entry-tile';
import { provideRouter } from '@angular/router';

describe('the views of a time entry', () => {
  it('shows a card with a link to it', async () => {
    mount(TimeEntryCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Running').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', TimeEntryRow],
    ['tile', TimeEntryTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(TimeEntryLabel);

    expect(await screen.findByText('Running')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const timeEntry = timeEntryMother.build({
    ...{ id: 'demo:1', work: 'Comet', status: 'running' },

    startedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('timeEntry', () => timeEntry)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
