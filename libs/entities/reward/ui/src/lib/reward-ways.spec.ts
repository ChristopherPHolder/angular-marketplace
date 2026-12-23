import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { rewardMother } from '@marketplace/entities/reward/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { RewardInspector } from './reward-inspector/reward-inspector';
import { RewardWays } from './reward-ways/reward-ways';

describe('ways of looking at rewards', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = rewardMother.list(3);
    const fixture = TestBed.createComponent(RewardWays, {
      bindings: [inputBinding('rewards', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(RewardInspector, {
      bindings: [
        inputBinding('reward', () => rewardMother.build()),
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
