import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { purchaseOrderTitle } from '@marketplace/entities/purchase-order/model';
import {
  purchaseOrderMother,
  providePurchaseOrderRepositoryFake,
  PurchaseOrderRepositoryFake,
} from '@marketplace/entities/purchase-order/testing';
import { PurchaseOrderRecordPage } from './purchase-order-record-page';

describe(PurchaseOrderRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = purchaseOrderMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePurchaseOrderRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(PurchaseOrderRepositoryFake).setPurchaseOrders([one]);
    TestBed.createComponent(PurchaseOrderRecordPage);

    expect(
      (await screen.findAllByText(purchaseOrderTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
