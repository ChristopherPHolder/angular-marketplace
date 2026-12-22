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
  SummarySeed,
  provideSummaryFakes,
} from '@marketplace/insights/summary/testing';
import { WhatChangedOptions } from '../what-changed-options';
import { WhatChangedSettings } from '../what-changed-settings/what-changed-settings';
import { WhatChangedWidget } from '../what-changed-widget/what-changed-widget';

describe(WhatChangedWidget, () => {
  it('says how much it changed', async () => {
    mountWhatChanged();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountWhatChanged();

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

  function mountWhatChanged({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SummarySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSummaryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/revenue',
      createMetricReport({
        metric: 'revenue',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(WhatChangedWidget);
  }

  function mountSettings(options: Partial<WhatChangedOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<WhatChangedOptions>) => void>();
    TestBed.createComponent(WhatChangedSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
