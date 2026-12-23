import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { subscriptionMother } from '@marketplace/entities/subscription/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { SubscriptionInspector } from './subscription-inspector/subscription-inspector';
import { SubscriptionWays } from './subscription-ways/subscription-ways';

describe('ways of looking at subscriptions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = subscriptionMother.list(3);
    const fixture = TestBed.createComponent(SubscriptionWays, {
      bindings: [inputBinding('subscriptions', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(SubscriptionInspector, {
      bindings: [
        inputBinding('subscription', () => subscriptionMother.build()),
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
