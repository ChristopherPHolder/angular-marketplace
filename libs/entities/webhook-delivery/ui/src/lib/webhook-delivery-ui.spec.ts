import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { webhookDeliveryMother } from '@marketplace/entities/webhook-delivery/testing';
import { screen } from '@testing-library/dom';
import { WebhookDeliveryCard } from './webhook-delivery-card/webhook-delivery-card';
import { WebhookDeliveryLabel } from './webhook-delivery-label/webhook-delivery-label';
import { WebhookDeliveryRow } from './webhook-delivery-row/webhook-delivery-row';
import { WebhookDeliverySkeleton } from './webhook-delivery-skeleton/webhook-delivery-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a message', () => {
  it('shows a card with a link to it', async () => {
    mount(WebhookDeliveryCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet: Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Waiting').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', WebhookDeliveryRow]])(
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
    mount(WebhookDeliveryLabel);

    expect(await screen.findByText('Waiting')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(WebhookDeliverySkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading messages');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const webhookDelivery = webhookDeliveryMother.build({
    ...{
      id: 'demo:1',
      webhookName: 'Comet',
      topic: 'Eastmere',
      status: 'waiting',
    },

    createdAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('webhookDelivery', () => webhookDelivery),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
