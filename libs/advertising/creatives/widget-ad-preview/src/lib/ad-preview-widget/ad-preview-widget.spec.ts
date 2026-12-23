import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CreativesSeed,
  provideCreativesFakes,
} from '@marketplace/advertising/creatives/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignTitle } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import { AdPreviewWidget } from '../ad-preview-widget/ad-preview-widget';

const campaign = campaignMother.build({ id: 'demo:1' });

describe(AdPreviewWidget, () => {
  it('leads to all about it', async () => {
    mountAdPreview();

    const link = await screen.findByRole('link', { name: 'Change it' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/advertising/creatives');
  });

  it('disappears when there is nothing to show', async () => {
    mountAdPreview({ seed: { campaigns: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There is no ad to show yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAdPreview({ seed: { campaigns: [] } });

    const words = await screen.findByText('There is no ad to show yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAdPreview({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAdPreview();

    expect(
      (await screen.findAllByText(campaignTitle(campaign))).length,
    ).toBeGreaterThan(0);
  });

  function mountAdPreview({
    seed = { campaigns: [campaign] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CreativesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCreativesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CampaignRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AdPreviewWidget);
    return repository;
  }
});
