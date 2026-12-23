import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SpendingLimitsSeed,
  provideSpendingLimitsFakes,
} from '@marketplace/organization/spending-limits/testing';
import { RaiseRequestsWidget } from '../raise-requests-widget/raise-requests-widget';

describe(RaiseRequestsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountRaiseRequests();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Ask the owner of the budget before you split an order.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountRaiseRequests();

    const link = await screen.findByRole('link', { name: 'See budgets' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/organization/spending-limits');
  });

  it('says what matters', async () => {
    mountRaiseRequests();

    expect(
      (
        await screen.findAllByText(
          'Ask the owner of the budget before you split an order.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountRaiseRequests({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SpendingLimitsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSpendingLimitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(RaiseRequestsWidget);
  }
});
