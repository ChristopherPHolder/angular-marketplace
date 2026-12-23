import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GuidedBuyingSeed,
  provideGuidedBuyingFakes,
} from '@marketplace/procurement/guided-buying/testing';
import { OffContractWarningWidget } from '../off-contract-warning-widget/off-contract-warning-widget';

describe(OffContractWarningWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountOffContractWarning();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'What you picked has no agreed price. Look for it in a catalog first.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountOffContractWarning();

    const link = await screen.findByRole('link', { name: 'Open the catalogs' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/procurement/hosted-catalogs');
  });

  it('says what matters', async () => {
    mountOffContractWarning();

    expect(
      (
        await screen.findAllByText(
          'What you picked has no agreed price. Look for it in a catalog first.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountOffContractWarning({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: GuidedBuyingSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGuidedBuyingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(OffContractWarningWidget);
  }
});
