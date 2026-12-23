import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/contract-pricing/home/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MarginWarningsWidget } from '../margin-warnings-widget/margin-warnings-widget';

describe(MarginWarningsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountMarginWarnings();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Discounts above 25 % should be checked against costs.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountMarginWarnings();

    const link = await screen.findByRole('link', { name: 'See price lists' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/contract-pricing/tiers');
  });

  it('says what matters', async () => {
    mountMarginWarnings();

    expect(
      (
        await screen.findAllByText(
          'Discounts above 25 % should be checked against costs.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountMarginWarnings({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: HomeSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(MarginWarningsWidget);
  }
});
