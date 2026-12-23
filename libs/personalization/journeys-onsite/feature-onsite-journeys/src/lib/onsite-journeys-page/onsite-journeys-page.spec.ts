import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { campaignTitle } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import {
  JourneysOnsiteSeed,
  provideJourneysOnsiteFakes,
} from '@marketplace/personalization/journeys-onsite/testing';
import { OnsiteJourneysPage } from '../onsite-journeys-page/onsite-journeys-page';

describe(OnsiteJourneysPage, () => {
  it('shows what there is', async () => {
    const campaigns = campaignMother.list(3, {});
    await openPage({ campaigns });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Onsite journeys' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(campaignTitle(campaigns[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      campaigns: [
        campaignMother.build({ id: 'demo:1', name: 'Lantern' }),
        campaignMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ campaigns: campaignMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const campaigns = campaignMother.list(1, {});
    await openPage({ campaigns }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CampaignRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(campaignTitle(campaigns[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ campaigns: campaignMother.list(2, { status: 'review' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(CampaignRepositoryFake)
          .getCampaigns()
          .map(({ status }) => status),
      )
      .toEqual(['running', 'running']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = campaignMother.list(2);
    await openPage(
      {
        campaigns: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(campaignTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(campaignTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: JourneysOnsiteSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideJourneysOnsiteFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: OnsiteJourneysPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CampaignRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
