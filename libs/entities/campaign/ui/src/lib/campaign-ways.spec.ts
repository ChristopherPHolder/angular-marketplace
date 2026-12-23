import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CampaignInspector } from './campaign-inspector/campaign-inspector';
import { CampaignWays } from './campaign-ways/campaign-ways';

describe('ways of looking at campaigns', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = campaignMother.list(3);
    const fixture = TestBed.createComponent(CampaignWays, {
      bindings: [inputBinding('campaigns', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CampaignInspector, {
      bindings: [
        inputBinding('campaign', () => campaignMother.build()),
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
