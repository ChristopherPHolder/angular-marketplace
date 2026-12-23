import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { purchaseOrderTitle } from '@marketplace/entities/purchase-order/model';
import {
  purchaseOrderMother,
  providePurchaseOrderRepositoryFake,
  PurchaseOrderRepositoryFake,
} from '@marketplace/entities/purchase-order/testing';
import { PurchaseOrdersPage } from './purchase-orders-page';

describe(PurchaseOrdersPage, () => {
  it('shows what there is', async () => {
    const one = purchaseOrderMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePurchaseOrderRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(PurchaseOrderRepositoryFake).setPurchaseOrders([one]);
    TestBed.createComponent(PurchaseOrdersPage);

    expect(
      (await screen.findAllByText(purchaseOrderTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
