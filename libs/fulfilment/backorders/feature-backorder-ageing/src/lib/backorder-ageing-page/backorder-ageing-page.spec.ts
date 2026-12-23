import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { purchaseOrderTitle } from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import {
  BackordersSeed,
  provideBackordersFakes,
} from '@marketplace/fulfilment/backorders/testing';
import { BackorderAgeingPage } from '../backorder-ageing-page/backorder-ageing-page';

describe(BackorderAgeingPage, () => {
  it('shows the newest', async () => {
    openPage({ purchaseOrders: [purchaseOrderMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          purchaseOrderTitle(purchaseOrderMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      purchaseOrders: purchaseOrderMother.list(3, { status: 'draft' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ purchaseOrders: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          purchaseOrderTitle(purchaseOrderMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Backorders/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/fulfilment/backorders');
  });

  function openPage(seed: BackordersSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBackordersFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PurchaseOrderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BackorderAgeingPage);
    return fake;
  }
});
