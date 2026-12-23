import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SpinAndWinSeed,
  provideSpinAndWinFakes,
} from '@marketplace/marketing/spin-and-win/testing';
import { WheelOfOffersWidget } from '../wheel-of-offers-widget/wheel-of-offers-widget';

describe(WheelOfOffersWidget, () => {
  it('says about each what there is to say', async () => {
    mountWheelOfOffers();

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Free delivery/ }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('radio')
          .map(
            (one) =>
              one.getAttribute('aria-checked') ??
              String((one as HTMLInputElement).checked),
          )
          .filter((is) => is === 'true'),
      )
      .toHaveLength(1);
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('says what matters', async () => {
    mountWheelOfOffers();

    expect(
      (await screen.findAllByText('Five percent', { exact: false })).length,
    ).toBeGreaterThan(0);
  });

  function mountWheelOfOffers({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SpinAndWinSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSpinAndWinFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(WheelOfOffersWidget);
  }
});
