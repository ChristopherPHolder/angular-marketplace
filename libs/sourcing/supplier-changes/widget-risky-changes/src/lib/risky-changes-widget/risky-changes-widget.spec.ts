import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SupplierChangesSeed,
  provideSupplierChangesFakes,
} from '@marketplace/sourcing/supplier-changes/testing';
import { RiskyChangesWidget } from '../risky-changes-widget/risky-changes-widget';

describe(RiskyChangesWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountRiskyChanges();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Never change bank details from an email alone. Call a number you already know.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountRiskyChanges();

    const link = await screen.findByRole('link', { name: 'See suppliers' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/sourcing/supplier-changes');
  });

  it('says what matters', async () => {
    mountRiskyChanges();

    expect(
      (
        await screen.findAllByText(
          'Never change bank details from an email alone. Call a number you already know.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountRiskyChanges({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SupplierChangesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplierChangesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(RiskyChangesWidget);
  }
});
