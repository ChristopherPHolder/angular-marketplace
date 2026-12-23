import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { marketingCampaignMother } from '@marketplace/entities/marketing-campaign/testing';
import { screen } from '@testing-library/dom';
import { MarketingCampaignCard } from './marketing-campaign-card/marketing-campaign-card';
import { MarketingCampaignLabel } from './marketing-campaign-label/marketing-campaign-label';
import { MarketingCampaignRow } from './marketing-campaign-row/marketing-campaign-row';
import { provideRouter } from '@angular/router';

describe('the views of a marketing campaign', () => {
  it('shows a card with a link to it', async () => {
    mount(MarketingCampaignCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', MarketingCampaignRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(MarketingCampaignLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const marketingCampaign = marketingCampaignMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    budget: { amount: 120, currency: 'EUR' },
    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('marketingCampaign', () => marketingCampaign),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
