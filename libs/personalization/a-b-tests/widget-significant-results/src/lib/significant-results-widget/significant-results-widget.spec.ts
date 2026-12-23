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
import { SignificantResultsWidget } from '../significant-results-widget/significant-results-widget';

describe(SignificantResultsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSignificantResults({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(experimentMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountSignificantResults({ label: 'In a tab' });

    await screen.findAllByText(experimentMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Significant results' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSignificantResults({
      seed: { experiments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No clear result yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSignificantResults({ seed: { experiments: [] } });

    const words = await screen.findByText('No clear result yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSignificantResults({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSignificantResults();

    expect(
      (await screen.findAllByText(experimentMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountSignificantResults({
    seed = {
      experiments: experimentMother.list(4, { status: 'finished', lift: 4 }),
    },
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
    TestBed.createComponent(SignificantResultsWidget);
    return repository;
  }
});
