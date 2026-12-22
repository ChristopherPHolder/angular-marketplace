import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AdImpactSeed,
  provideAdImpactFakes,
} from '@marketplace/insights/ad-impact/testing';
import { AdContributionOptions } from '../ad-contribution-options';
import { AdContributionSettings } from '../ad-contribution-settings/ad-contribution-settings';
import { AdContributionWidget } from '../ad-contribution-widget/ad-contribution-widget';

const path = 'reports/ad-orders';
const answer = createMetricReport({
  metric: 'ad-orders',
  range: { from: '2026-03-01', to: '2026-03-04' },
  days: [20, 42, null, 22],
  value: 84,
});

describe(AdContributionWidget, () => {
  it('says which day was the best', async () => {
    mountAdContribution();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('42');
    expect(highest.closest('div')?.textContent).toContain('Mar 2, 2026');
  });

  it('leaves out a day nobody counted', async () => {
    mountAdContribution();
    const table = within(
      await screen.findByRole('table', { name: 'Orders from ads' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('can be tried again when the numbers don’t come', async () => {
    const api = mountAdContribution();
    api.fail('GET', path, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(path, answer);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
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

  function mountAdContribution({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: AdImpactSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAdImpactFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(path, answer);
    TestBed.createComponent(AdContributionWidget);
    return api;
  }

  function mountSettings(options: Partial<AdContributionOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<AdContributionOptions>) => void>();
    TestBed.createComponent(AdContributionSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
