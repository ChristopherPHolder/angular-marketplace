import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import {
  SummarySeed,
  provideSummaryFakes,
} from '@marketplace/insights/summary/testing';
import { PerformanceScoreOptions } from '../performance-score-options';
import { PerformanceScoreSettings } from '../performance-score-settings/performance-score-settings';
import { PerformanceScoreWidget } from '../performance-score-widget/performance-score-widget';

const metric = metricMother.build({
  id: 'demo:1',
  label: 'Rating',
  explanation: 'How happy buyers are, from 1 to 5',
  value: 4.5,
  target: 5,
  goodWhen: 'up',
});

describe(PerformanceScoreWidget, () => {
  it('weighs all parts the same', async () => {
    mountPerformanceScore();

    expect(
      (await screen.findByRole('progressbar')).getAttribute('aria-valuenow'),
    ).toBe('90');
  });

  it('disappears when there is nothing to show', async () => {
    mountPerformanceScore({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText(
      'Set a goal for one of your numbers, and see here how close you are',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPerformanceScore({ seed: { metrics: [] } });

    const words = await screen.findByText(
      'Set a goal for one of your numbers, and see here how close you are',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPerformanceScore({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPerformanceScore();

    expect(
      (await screen.findAllByText('You are doing very well')).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountPerformanceScore({
    seed = { metrics: [metric] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SummarySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSummaryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PerformanceScoreWidget);
    return repository;
  }

  function mountSettings(options: Partial<PerformanceScoreOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<PerformanceScoreOptions>) => void>();
    TestBed.createComponent(PerformanceScoreSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
