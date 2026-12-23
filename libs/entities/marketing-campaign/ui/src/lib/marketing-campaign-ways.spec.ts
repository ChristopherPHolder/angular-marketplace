import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { marketingCampaignMother } from '@marketplace/entities/marketing-campaign/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { MarketingCampaignInspector } from './marketing-campaign-inspector/marketing-campaign-inspector';
import { MarketingCampaignWays } from './marketing-campaign-ways/marketing-campaign-ways';

describe('ways of looking at marketing campaigns', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = marketingCampaignMother.list(3);
    const fixture = TestBed.createComponent(MarketingCampaignWays, {
      bindings: [inputBinding('marketingCampaigns', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(MarketingCampaignInspector, {
      bindings: [
        inputBinding('marketingCampaign', () =>
          marketingCampaignMother.build(),
        ),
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
