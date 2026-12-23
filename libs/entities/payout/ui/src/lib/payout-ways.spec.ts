import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { payoutMother } from '@marketplace/entities/payout/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { PayoutInspector } from './payout-inspector/payout-inspector';
import { PayoutWays } from './payout-ways/payout-ways';

describe('ways of looking at payouts', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = payoutMother.list(3);
    const fixture = TestBed.createComponent(PayoutWays, {
      bindings: [inputBinding('payouts', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(PayoutInspector, {
      bindings: [
        inputBinding('payout', () => payoutMother.build()),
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
