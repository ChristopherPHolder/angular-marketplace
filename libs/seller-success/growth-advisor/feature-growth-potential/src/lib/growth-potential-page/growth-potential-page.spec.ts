import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { goalTitle } from '@marketplace/entities/goal/model';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import {
  GrowthAdvisorSeed,
  provideGrowthAdvisorFakes,
} from '@marketplace/seller-success/growth-advisor/testing';
import { GrowthPotentialPage } from '../growth-potential-page/growth-potential-page';

describe(GrowthPotentialPage, () => {
  it('shows the newest', async () => {
    openPage({ goals: [goalMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          goalTitle(goalMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ goals: [] });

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
      (await screen.findAllByText(goalTitle(goalMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Growth opportunities/ })
      ).getAttribute('href'),
    ).toBe('/wheels/seller-success/growth-advisor');
  });

  function openPage(seed: GrowthAdvisorSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideGrowthAdvisorFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(GoalRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(GrowthPotentialPage);
    return fake;
  }
});
