import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  itemMother,
  provideItemRepositoryFake,
  ItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { stockItemTitle } from '@marketplace/entities/stock-item/model';
import {
  stockItemMother,
  provideStockItemRepositoryFake,
  StockItemRepositoryFake,
} from '@marketplace/entities/stock-item/testing';
import { stockMovementTitle } from '@marketplace/entities/stock-movement/model';
import {
  stockMovementMother,
  provideStockMovementRepositoryFake,
  StockMovementRepositoryFake,
} from '@marketplace/entities/stock-movement/testing';
import { storagePlaceTitle } from '@marketplace/entities/storage-place/model';
import {
  storagePlaceMother,
  provideStoragePlaceRepositoryFake,
  StoragePlaceRepositoryFake,
} from '@marketplace/entities/storage-place/testing';
import { supplierTitle } from '@marketplace/entities/supplier/model';
import {
  supplierMother,
  provideSupplierRepositoryFake,
  SupplierRepositoryFake,
} from '@marketplace/entities/supplier/testing';
import { supplierPriceTitle } from '@marketplace/entities/supplier-price/model';
import {
  supplierPriceMother,
  provideSupplierPriceRepositoryFake,
  SupplierPriceRepositoryFake,
} from '@marketplace/entities/supplier-price/testing';
import { purchaseOrderTitle } from '@marketplace/entities/purchase-order/model';
import {
  purchaseOrderMother,
  providePurchaseOrderRepositoryFake,
  PurchaseOrderRepositoryFake,
} from '@marketplace/entities/purchase-order/testing';
import { requisitionTitle } from '@marketplace/entities/requisition/model';
import {
  requisitionMother,
  provideRequisitionRepositoryFake,
  RequisitionRepositoryFake,
} from '@marketplace/entities/requisition/testing';
import { recallTitle } from '@marketplace/entities/recall/model';
import {
  recallMother,
  provideRecallRepositoryFake,
  RecallRepositoryFake,
} from '@marketplace/entities/recall/testing';
import { assetTitle } from '@marketplace/entities/asset/model';
import {
  assetMother,
  provideAssetRepositoryFake,
  AssetRepositoryFake,
} from '@marketplace/entities/asset/testing';
import { routes } from './routes';

describe('routes of records/stock', () => {
  it('list items and open one of them', async () => {
    const one = itemMother.build();
    const harness = await openMarket(provideItemRepositoryFake());
    TestBed.inject(ItemRepositoryFake).setItems([one]);

    await harness.navigateByUrl('/items');
    expect((await screen.findAllByText(itemTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/items/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: itemTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list stock-items and open one of them', async () => {
    const one = stockItemMother.build();
    const harness = await openMarket(provideStockItemRepositoryFake());
    TestBed.inject(StockItemRepositoryFake).setStockItems([one]);

    await harness.navigateByUrl('/stock-items');
    expect(
      (await screen.findAllByText(stockItemTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/stock-items/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: stockItemTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list stock-movements and open one of them', async () => {
    const one = stockMovementMother.build();
    const harness = await openMarket(provideStockMovementRepositoryFake());
    TestBed.inject(StockMovementRepositoryFake).setStockMovements([one]);

    await harness.navigateByUrl('/stock-movements');
    expect(
      (await screen.findAllByText(stockMovementTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/stock-movements/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: stockMovementTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list storage-places and open one of them', async () => {
    const one = storagePlaceMother.build();
    const harness = await openMarket(provideStoragePlaceRepositoryFake());
    TestBed.inject(StoragePlaceRepositoryFake).setStoragePlaces([one]);

    await harness.navigateByUrl('/storage-places');
    expect(
      (await screen.findAllByText(storagePlaceTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/storage-places/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: storagePlaceTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list suppliers and open one of them', async () => {
    const one = supplierMother.build();
    const harness = await openMarket(provideSupplierRepositoryFake());
    TestBed.inject(SupplierRepositoryFake).setSuppliers([one]);

    await harness.navigateByUrl('/suppliers');
    expect(
      (await screen.findAllByText(supplierTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/suppliers/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: supplierTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list supplier-prices and open one of them', async () => {
    const one = supplierPriceMother.build();
    const harness = await openMarket(provideSupplierPriceRepositoryFake());
    TestBed.inject(SupplierPriceRepositoryFake).setSupplierPrices([one]);

    await harness.navigateByUrl('/supplier-prices');
    expect(
      (await screen.findAllByText(supplierPriceTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/supplier-prices/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: supplierPriceTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list purchase-orders and open one of them', async () => {
    const one = purchaseOrderMother.build();
    const harness = await openMarket(providePurchaseOrderRepositoryFake());
    TestBed.inject(PurchaseOrderRepositoryFake).setPurchaseOrders([one]);

    await harness.navigateByUrl('/purchase-orders');
    expect(
      (await screen.findAllByText(purchaseOrderTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/purchase-orders/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: purchaseOrderTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list requisitions and open one of them', async () => {
    const one = requisitionMother.build();
    const harness = await openMarket(provideRequisitionRepositoryFake());
    TestBed.inject(RequisitionRepositoryFake).setRequisitions([one]);

    await harness.navigateByUrl('/requisitions');
    expect(
      (await screen.findAllByText(requisitionTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/requisitions/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: requisitionTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list recalls and open one of them', async () => {
    const one = recallMother.build();
    const harness = await openMarket(provideRecallRepositoryFake());
    TestBed.inject(RecallRepositoryFake).setRecalls([one]);

    await harness.navigateByUrl('/recalls');
    expect(
      (await screen.findAllByText(recallTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/recalls/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: recallTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list assets and open one of them', async () => {
    const one = assetMother.build();
    const harness = await openMarket(provideAssetRepositoryFake());
    TestBed.inject(AssetRepositoryFake).setAssets([one]);

    await harness.navigateByUrl('/assets');
    expect(
      (await screen.findAllByText(assetTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/assets/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: assetTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake('records.stock.view', 'records.stock.manage'),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
