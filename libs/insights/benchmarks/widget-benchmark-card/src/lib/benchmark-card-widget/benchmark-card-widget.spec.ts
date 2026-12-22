import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BenchmarksSeed,
  provideBenchmarksFakes,
} from '@marketplace/insights/benchmarks/testing';
import { BenchmarkCardOptions } from '../benchmark-card-options';
import { BenchmarkCardSettings } from '../benchmark-card-settings/benchmark-card-settings';
import { BenchmarkCardWidget } from '../benchmark-card-widget/benchmark-card-widget';

describe(BenchmarkCardWidget, () => {
  it('says how much it changed', async () => {
    mountBenchmarkCard();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountBenchmarkCard();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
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

  function mountBenchmarkCard({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BenchmarksSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBenchmarksFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/price-index',
      createMetricReport({
        metric: 'price-index',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(BenchmarkCardWidget);
  }

  function mountSettings(options: Partial<BenchmarkCardOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<BenchmarkCardOptions>) => void>();
    TestBed.createComponent(BenchmarkCardSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
