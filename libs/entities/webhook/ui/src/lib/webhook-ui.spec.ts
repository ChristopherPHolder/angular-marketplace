import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { webhookMother } from '@marketplace/entities/webhook/testing';
import { screen } from '@testing-library/dom';
import { WebhookCard } from './webhook-card/webhook-card';
import { WebhookLabel } from './webhook-label/webhook-label';
import { WebhookRow } from './webhook-row/webhook-row';
import { WebhookSkeleton } from './webhook-skeleton/webhook-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a webhook', () => {
  it('shows a card with a link to it', async () => {
    mount(WebhookCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Doesn’t answer').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', WebhookRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(WebhookLabel);

    expect(await screen.findByText('Doesn’t answer')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(WebhookCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-webhook-label')).toBeNull();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(WebhookSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading webhooks');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const webhook = webhookMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'failing' },
    ...(isUsual && { status: 'active' }),

    createdAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('webhook', () => webhook)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
