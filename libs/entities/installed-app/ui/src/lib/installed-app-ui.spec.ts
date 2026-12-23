import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { installedAppMother } from '@marketplace/entities/installed-app/testing';
import { screen } from '@testing-library/dom';
import { InstalledAppCard } from './installed-app-card/installed-app-card';
import { InstalledAppLabel } from './installed-app-label/installed-app-label';
import { InstalledAppRow } from './installed-app-row/installed-app-row';
import { InstalledAppSkeleton } from './installed-app-skeleton/installed-app-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of an installed app', () => {
  it('shows a card with a link to it', async () => {
    mount(InstalledAppCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Asks for more').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', InstalledAppRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(InstalledAppLabel);

    expect(await screen.findByText('Asks for more')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(InstalledAppCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-installed-app-label')).toBeNull();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(InstalledAppSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading installed apps');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const installedApp = installedAppMother.build({
    ...{ id: 'demo:1', appName: 'Comet', status: 'asks' },
    ...(isUsual && { status: 'active' }),

    installedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('installedApp', () => installedApp),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
