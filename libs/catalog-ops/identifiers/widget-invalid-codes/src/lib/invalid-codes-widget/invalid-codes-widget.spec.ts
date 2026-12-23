import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  IdentifiersSeed,
  provideIdentifiersFakes,
} from '@marketplace/catalog-ops/identifiers/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { InvalidCodesWidget } from '../invalid-codes-widget/invalid-codes-widget';

describe(InvalidCodesWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountInvalidCodes();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'A barcode of thirteen digits must end with the right check digit.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountInvalidCodes();

    const link = await screen.findByRole('link', { name: 'See identifiers' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/catalog-ops/identifiers');
  });

  it('says what matters', async () => {
    mountInvalidCodes();

    expect(
      (
        await screen.findAllByText(
          'A barcode of thirteen digits must end with the right check digit.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountInvalidCodes({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: IdentifiersSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideIdentifiersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(InvalidCodesWidget);
  }
});
