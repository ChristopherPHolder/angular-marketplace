import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { apiKeyMother } from '@marketplace/entities/api-key/testing';
import { screen } from '@testing-library/dom';
import { ApiKeyCard } from './api-key-card/api-key-card';
import { ApiKeyLabel } from './api-key-label/api-key-label';
import { ApiKeyRow } from './api-key-row/api-key-row';
import { ApiKeySkeleton } from './api-key-skeleton/api-key-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of an api key', () => {
  it('shows a card with a link to it', async () => {
    mount(ApiKeyCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Revoked').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', ApiKeyRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(ApiKeyLabel);

    expect(await screen.findByText('Revoked')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(ApiKeyCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-api-key-label')).toBeNull();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ApiKeySkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading api keys');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const apiKey = apiKeyMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'revoked' },
    ...(isUsual && { status: 'active' }),

    createdAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('apiKey', () => apiKey)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
