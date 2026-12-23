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
  ABTestsSeed,
  provideABTestsFakes,
} from '@marketplace/personalization/a-b-tests/testing';
import { SampleProgressWidget } from '../sample-progress-widget/sample-progress-widget';

describe(SampleProgressWidget, () => {
  it('adds up what counts', async () => {
    mountSampleProgress();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountSampleProgress({
      seed: { experiments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No test yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSampleProgress({ seed: { experiments: [] } });

    const words = await screen.findByText('No test yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSampleProgress({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSampleProgress({
    seed = { experiments: experimentMother.list(4, { status: 'finished' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ABTestsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideABTestsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ExperimentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SampleProgressWidget);
    return repository;
  }
});
