import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TrialsSeed,
  provideTrialsFakes,
} from '@marketplace/recurring/trials/testing';
import { ExtensionRequestsWidget } from '../extension-requests-widget/extension-requests-widget';

describe(ExtensionRequestsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountExtensionRequests();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'One extension of a week, if the person has used the product.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountExtensionRequests();

    const link = await screen.findByRole('link', { name: 'See trials' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/recurring/trials');
  });

  it('says what matters', async () => {
    mountExtensionRequests();

    expect(
      (
        await screen.findAllByText(
          'One extension of a week, if the person has used the product.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountExtensionRequests({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: TrialsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTrialsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ExtensionRequestsWidget);
  }
});
