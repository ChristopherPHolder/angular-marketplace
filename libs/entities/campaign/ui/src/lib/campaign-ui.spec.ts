import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { screen } from '@testing-library/dom';
import { CampaignCard } from './campaign-card/campaign-card';
import { CampaignLabel } from './campaign-label/campaign-label';
import { CampaignSkeleton } from './campaign-skeleton/campaign-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a campaign', () => {
  it('shows a card with a link to it', async () => {
    mount(CampaignCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(CampaignLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(CampaignSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading campaigns');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const campaign = campaignMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    budget: { amount: 120, currency: 'EUR' },
    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('campaign', () => campaign)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
