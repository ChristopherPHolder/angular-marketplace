import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { userTitle } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import {
  EligibilitySeed,
  provideEligibilityFakes,
} from '@marketplace/rules-engine/eligibility/testing';
import { EligibilityHitRatePage } from '../eligibility-hit-rate-page/eligibility-hit-rate-page';

describe(EligibilityHitRatePage, () => {
  it('shows the newest', async () => {
    openPage({ users: [userMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          userTitle(userMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ users: [] });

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
      (await screen.findAllByText(userTitle(userMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Eligibility rules/ })
      ).getAttribute('href'),
    ).toBe('/wheels/rules-engine/eligibility');
  });

  function openPage(seed: EligibilitySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideEligibilityFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(UserRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(EligibilityHitRatePage);
    return fake;
  }
});
