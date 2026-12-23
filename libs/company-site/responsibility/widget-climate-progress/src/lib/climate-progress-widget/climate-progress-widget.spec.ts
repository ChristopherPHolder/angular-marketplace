import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ResponsibilitySeed,
  provideResponsibilityFakes,
} from '@marketplace/company-site/responsibility/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import { ClimateProgressWidget } from '../climate-progress-widget/climate-progress-widget';

describe(ClimateProgressWidget, () => {
  it('says how much is left', async () => {
    mountClimateProgress({ options: { target: 47 } });
    const bar = await screen.findByRole('progressbar');

    expect(bar.getAttribute('aria-valuemax')).toBe('47');
    expect(screen.getByText(/to go/).textContent).toMatch(/\b5\b/);
  });

  it('disappears when there is nothing to show', async () => {
    mountClimateProgress({ seed: { metrics: [] } });

    const words = await screen.findByText('No goal is set yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountClimateProgress({
      seed: { metrics: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('No goal is set yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountClimateProgress({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountClimateProgress();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountClimateProgress({
    seed = { metrics: metricMother.list(4, { value: 42 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ResponsibilitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideResponsibilityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ClimateProgressWidget);
    return repository;
  }
});
