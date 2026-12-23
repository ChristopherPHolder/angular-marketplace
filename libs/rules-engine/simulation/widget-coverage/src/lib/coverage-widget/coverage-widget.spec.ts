import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ExperimentRepositoryFake,
  experimentMother,
} from '@marketplace/entities/experiment/testing';
import {
  SimulationSeed,
  provideSimulationFakes,
} from '@marketplace/rules-engine/simulation/testing';
import { CoverageWidget } from '../coverage-widget/coverage-widget';

describe(CoverageWidget, () => {
  it('adds up what counts', async () => {
    mountCoverage();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountCoverage({
      seed: { experiments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No simulations yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCoverage({ seed: { experiments: [] } });

    const words = await screen.findByText('No simulations yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCoverage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCoverage({
    seed = { experiments: experimentMother.list(4, { status: 'finished' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SimulationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSimulationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ExperimentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CoverageWidget);
    return repository;
  }
});
