import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { experimentTitle } from '@marketplace/entities/experiment/model';
import {
  ExperimentRepositoryFake,
  experimentMother,
} from '@marketplace/entities/experiment/testing';
import {
  ScenariosSeed,
  provideScenariosFakes,
} from '@marketplace/planning/scenarios/testing';
import { ScenarioComparisonPage } from '../scenario-comparison-page/scenario-comparison-page';

describe(ScenarioComparisonPage, () => {
  it('shows the newest', async () => {
    openPage({ experiments: [experimentMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          experimentTitle(experimentMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ experiments: experimentMother.list(3, { status: 'draft' }) });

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
    openPage({ experiments: [] });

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
      (await screen.findAllByText(experimentTitle(experimentMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /What-if scenarios/ })
      ).getAttribute('href'),
    ).toBe('/wheels/planning/scenarios');
  });

  function openPage(seed: ScenariosSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideScenariosFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ExperimentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ScenarioComparisonPage);
    return fake;
  }
});
