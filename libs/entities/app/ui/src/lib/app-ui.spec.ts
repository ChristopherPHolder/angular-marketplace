import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { appMother } from '@marketplace/entities/app/testing';
import { screen } from '@testing-library/dom';
import { AppCard } from './app-card/app-card';
import { AppLabel } from './app-label/app-label';
import { AppRow } from './app-row/app-row';
import { AppSkeleton } from './app-skeleton/app-skeleton';
import { AppTile } from './app-tile/app-tile';
import { provideRouter } from '@angular/router';

describe('the views of an app', () => {
  it('shows a card with a link to it', async () => {
    mount(AppCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', AppRow],
    ['tile', AppTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(AppLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(AppCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-app-label')).toBeNull();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(AppSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading apps');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const app = appMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },
    ...(isUsual && { status: 'live' }),

    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('app', () => app)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
