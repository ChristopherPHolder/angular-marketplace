import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ProductRecallsSeed,
  provideProductRecallsFakes,
} from '@marketplace/trust-safety/product-recalls/testing';
import { NewRecallsWidget } from '../new-recalls-widget/new-recalls-widget';

describe(NewRecallsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountNewRecalls();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('A new recall needs its listings checked today.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountNewRecalls();

    const link = await screen.findByRole('link', { name: 'Open recalls' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/trust-safety/product-recalls');
  });

  it('says what matters', async () => {
    mountNewRecalls();

    expect(
      (
        await screen.findAllByText(
          'A new recall needs its listings checked today.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountNewRecalls({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ProductRecallsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProductRecallsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(NewRecallsWidget);
  }
});
