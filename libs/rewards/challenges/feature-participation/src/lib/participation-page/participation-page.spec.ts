import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { campaignTitle } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import {
  ChallengesSeed,
  provideChallengesFakes,
} from '@marketplace/rewards/challenges/testing';
import { ParticipationPage } from '../participation-page/participation-page';

describe(ParticipationPage, () => {
  it('shows the newest', async () => {
    openPage({ campaigns: [campaignMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          campaignTitle(campaignMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ campaigns: campaignMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ campaigns: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(campaignTitle(campaignMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Challenges/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/rewards/challenges');
  });

  function openPage(seed: ChallengesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideChallengesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CampaignRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ParticipationPage);
    return fake;
  }
});
