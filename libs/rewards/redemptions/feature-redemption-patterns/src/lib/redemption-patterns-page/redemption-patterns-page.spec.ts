import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { rewardTitle } from '@marketplace/entities/reward/model';
import {
  RewardRepositoryFake,
  rewardMother,
} from '@marketplace/entities/reward/testing';
import {
  RedemptionsSeed,
  provideRedemptionsFakes,
} from '@marketplace/rewards/redemptions/testing';
import { RedemptionPatternsPage } from '../redemption-patterns-page/redemption-patterns-page';

describe(RedemptionPatternsPage, () => {
  it('shows the newest', async () => {
    openPage({ rewards: [rewardMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          rewardTitle(rewardMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ rewards: [] });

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
      (await screen.findAllByText(rewardTitle(rewardMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Redemptions/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/rewards/redemptions');
  });

  function openPage(seed: RedemptionsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRedemptionsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(RewardRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RedemptionPatternsPage);
    return fake;
  }
});
