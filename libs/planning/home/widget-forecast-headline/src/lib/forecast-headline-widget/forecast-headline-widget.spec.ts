import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/planning/home/testing';
import { ForecastHeadlineWidget } from '../forecast-headline-widget/forecast-headline-widget';

const metric = metricMother.build({ id: 'demo:1' });

describe(ForecastHeadlineWidget, () => {
  it('leads to all about it', async () => {
    mountForecastHeadline();

    const link = await screen.findByRole('link', {
      name: 'Open forecast headline',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/planning/home');
  });

  it('disappears when there is nothing to show', async () => {
    mountForecastHeadline({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is forecast');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountForecastHeadline({ seed: { metrics: [] } });

    const words = await screen.findByText('Nothing is forecast');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountForecastHeadline({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountForecastHeadline();

    expect(
      (await screen.findAllByText(metricTitle(metric))).length,
    ).toBeGreaterThan(0);
  });

  function mountForecastHeadline({
    seed = { metrics: [metric] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ForecastHeadlineWidget);
    return repository;
  }
});
