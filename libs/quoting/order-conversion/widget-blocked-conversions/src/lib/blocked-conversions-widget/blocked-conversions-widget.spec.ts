import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderConversionSeed,
  provideOrderConversionFakes,
} from '@marketplace/quoting/order-conversion/testing';
import { BlockedConversionsWidget } from '../blocked-conversions-widget/blocked-conversions-widget';

describe(BlockedConversionsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountBlockedConversions();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Check the credit limit and the delivery address before you convert.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountBlockedConversions();

    const link = await screen.findByRole('link', { name: 'See conversions' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/quoting/order-conversion');
  });

  it('says what matters', async () => {
    mountBlockedConversions();

    expect(
      (
        await screen.findAllByText(
          'Check the credit limit and the delivery address before you convert.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountBlockedConversions({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: OrderConversionSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOrderConversionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(BlockedConversionsWidget);
  }
});
