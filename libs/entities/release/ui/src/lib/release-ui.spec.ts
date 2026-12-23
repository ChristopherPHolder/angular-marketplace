import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { releaseMother } from '@marketplace/entities/release/testing';
import { screen } from '@testing-library/dom';
import { ReleaseCard } from './release-card/release-card';
import { ReleaseLabel } from './release-label/release-label';
import { ReleaseRow } from './release-row/release-row';
import { provideRouter } from '@angular/router';

describe('the views of a release', () => {
  it('shows a card with a link to it', async () => {
    mount(ReleaseCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', ReleaseRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(ReleaseLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const release = releaseMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'planned' },

    plannedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('release', () => release)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
