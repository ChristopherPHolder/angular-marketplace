import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ImportTaxesSeed,
  provideImportTaxesFakes,
} from '@marketplace/cross-border/import-taxes/testing';
import { ThresholdsNearWidget } from '../thresholds-near-widget/thresholds-near-widget';

describe(ThresholdsNearWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountThresholdsNear();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Sales in some countries are close to a tax limit.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountThresholdsNear();

    const link = await screen.findByRole('link', { name: 'Check thresholds' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/cross-border/import-taxes');
  });

  it('says what matters', async () => {
    mountThresholdsNear();

    expect(
      (
        await screen.findAllByText(
          'Sales in some countries are close to a tax limit.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountThresholdsNear({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ImportTaxesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideImportTaxesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ThresholdsNearWidget);
  }
});
