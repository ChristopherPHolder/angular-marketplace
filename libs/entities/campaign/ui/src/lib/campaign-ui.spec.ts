import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CampaignCard } from './campaign-card/campaign-card';
import { CampaignHeader } from './campaign-header/campaign-header';
import { CampaignHoverCard } from './campaign-hover-card/campaign-hover-card';
import { CampaignLabel } from './campaign-label/campaign-label';
import { CampaignPicker } from './campaign-picker/campaign-picker';
import { CampaignRow } from './campaign-row/campaign-row';
import { CampaignSkeleton } from './campaign-skeleton/campaign-skeleton';
import { CampaignSummary } from './campaign-summary/campaign-summary';
import { CampaignTile } from './campaign-tile/campaign-tile';

import { provideRouter } from '@angular/router';

describe('the views of a campaign', () => {
  it('shows a card with a link to it', async () => {
    mount(CampaignCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', CampaignRow],
    ['tile', CampaignTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(CampaignHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(CampaignLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(CampaignSummary);

    expect((await screen.findAllByText('Starts')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(CampaignHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const campaigns = [
      campaignMother.build({ id: 'demo:1', name: 'Comet', status: 'draft' }),
      campaignMother.build({ id: 'demo:2', name: 'Zephyr', status: 'draft' }),
    ];
    TestBed.createComponent(CampaignPicker, {
      bindings: [
        inputBinding('campaigns', () => campaigns),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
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
