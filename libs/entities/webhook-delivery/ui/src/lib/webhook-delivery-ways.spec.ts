import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { webhookDeliveryMother } from '@marketplace/entities/webhook-delivery/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { WebhookDeliveryInspector } from './webhook-delivery-inspector/webhook-delivery-inspector';
import { WebhookDeliveryWays } from './webhook-delivery-ways/webhook-delivery-ways';

describe('ways of looking at messages', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = webhookDeliveryMother.list(3);
    const fixture = TestBed.createComponent(WebhookDeliveryWays, {
      bindings: [inputBinding('webhookDeliveries', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(7);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(WebhookDeliveryInspector, {
      bindings: [
        inputBinding('webhookDelivery', () => webhookDeliveryMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(4);
  });
});
