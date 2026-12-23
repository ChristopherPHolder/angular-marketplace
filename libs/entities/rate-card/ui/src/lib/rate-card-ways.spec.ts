import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { rateCardMother } from '@marketplace/entities/rate-card/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { RateCardInspector } from './rate-card-inspector/rate-card-inspector';
import { RateCardWays } from './rate-card-ways/rate-card-ways';

describe('ways of looking at rate cards', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = rateCardMother.list(3);
    const fixture = TestBed.createComponent(RateCardWays, {
      bindings: [inputBinding('rateCards', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(RateCardInspector, {
      bindings: [
        inputBinding('rateCard', () => rateCardMother.build()),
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
