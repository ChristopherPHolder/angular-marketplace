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
  VisibilitySeed,
  provideVisibilityFakes,
} from '@marketplace/insights/visibility/testing';
import { SearchPositionOptions } from '../search-position-options';
import { SearchPositionSettings } from '../search-position-settings/search-position-settings';
import { SearchPositionWidget } from '../search-position-widget/search-position-widget';

describe(SearchPositionWidget, () => {
  it('says how much it changed', async () => {
    mountSearchPosition();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountSearchPosition();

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

  function mountSearchPosition({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: VisibilitySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVisibilityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/position',
      createMetricReport({
        metric: 'position',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(SearchPositionWidget);
  }

  function mountSettings(options: Partial<SearchPositionOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SearchPositionOptions>) => void>();
    TestBed.createComponent(SearchPositionSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
