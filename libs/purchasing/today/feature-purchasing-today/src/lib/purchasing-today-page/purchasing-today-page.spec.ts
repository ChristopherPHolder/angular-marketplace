import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { purchaseOrderTitle } from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/purchasing/today/testing';
import { PurchasingTodayPage } from '../purchasing-today-page/purchasing-today-page';

describe(PurchasingTodayPage, () => {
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

  function openPage(seed: TodaySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideTodayFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(PurchaseOrderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PurchasingTodayPage);
    return fake;
  }
});
