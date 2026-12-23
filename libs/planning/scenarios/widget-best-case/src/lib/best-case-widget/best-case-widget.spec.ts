import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { experimentTitle } from '@marketplace/entities/experiment/model';
import {
  ExperimentRepositoryFake,
  experimentMother,
} from '@marketplace/entities/experiment/testing';
import {
  ScenariosSeed,
  provideScenariosFakes,
} from '@marketplace/planning/scenarios/testing';
import { BestCaseWidget } from '../best-case-widget/best-case-widget';

const experiment = experimentMother.build({ id: 'demo:1', status: 'finished' });

describe(BestCaseWidget, () => {
  it('leads to all about it', async () => {
    mountBestCase();

    const link = await screen.findByRole('link', { name: 'Open best case' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/planning/scenarios');
  });

  it('disappears when there is nothing to show', async () => {
    mountBestCase({
      seed: { experiments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No scenario was run');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBestCase({ seed: { experiments: [] } });

    const words = await screen.findByText('No scenario was run');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBestCase({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBestCase();

    expect(
      (await screen.findAllByText(experimentTitle(experiment))).length,
    ).toBeGreaterThan(0);
  });

  function mountBestCase({
    seed = { experiments: [experiment] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ScenariosSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideScenariosFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ExperimentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BestCaseWidget);
    return repository;
  }
});
