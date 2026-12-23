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
import { WorstCaseWidget } from '../worst-case-widget/worst-case-widget';

const experiment = experimentMother.build({ id: 'demo:1', status: 'finished' });

describe(WorstCaseWidget, () => {
  it('leads to all about it', async () => {
    mountWorstCase();

    const link = await screen.findByRole('link', { name: 'Open worst case' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/planning/scenarios');
  });

  it('disappears when there is nothing to show', async () => {
    mountWorstCase({
      seed: { experiments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No scenario was run');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWorstCase({ seed: { experiments: [] } });

    const words = await screen.findByText('No scenario was run');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWorstCase({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWorstCase();

    expect(
      (await screen.findAllByText(experimentTitle(experiment))).length,
    ).toBeGreaterThan(0);
  });

  function mountWorstCase({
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
    TestBed.createComponent(WorstCaseWidget);
    return repository;
  }
});
