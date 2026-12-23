import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { webhookMother } from '@marketplace/entities/webhook/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { WebhookInspector } from './webhook-inspector/webhook-inspector';
import { WebhookWays } from './webhook-ways/webhook-ways';

describe('ways of looking at webhooks', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = webhookMother.list(3);
    const fixture = TestBed.createComponent(WebhookWays, {
      bindings: [inputBinding('webhooks', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(WebhookInspector, {
      bindings: [
        inputBinding('webhook', () => webhookMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
