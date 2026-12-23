import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { syncRunMother } from '@marketplace/entities/sync-run/testing';
import { screen } from '@testing-library/dom';
import { SyncRunCard } from './sync-run-card/sync-run-card';
import { SyncRunLabel } from './sync-run-label/sync-run-label';
import { SyncRunRow } from './sync-run-row/sync-run-row';
import { provideRouter } from '@angular/router';

describe('the views of a sync run', () => {
  it('shows a card with a link to it', async () => {
    mount(SyncRunCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet: Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Running').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', SyncRunRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect(
        (await screen.findAllByText('Comet: Eastmere')).length,
      ).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(SyncRunLabel);

    expect(await screen.findByText('Running')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const syncRun = syncRunMother.build({
    ...{
      id: 'demo:1',
      connectionName: 'Comet',
      job: 'Eastmere',
      status: 'running',
    },

    startedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('syncRun', () => syncRun)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
