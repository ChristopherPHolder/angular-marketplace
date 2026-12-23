import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { shipmentTitle } from '@marketplace/entities/shipment/model';
import {
  shipmentMother,
  provideShipmentRepositoryFake,
  ShipmentRepositoryFake,
} from '@marketplace/entities/shipment/testing';
import { vehicleTitle } from '@marketplace/entities/vehicle/model';
import {
  vehicleMother,
  provideVehicleRepositoryFake,
  VehicleRepositoryFake,
} from '@marketplace/entities/vehicle/testing';
import { routeTitle } from '@marketplace/entities/route/model';
import {
  routeMother,
  provideRouteRepositoryFake,
  RouteRepositoryFake,
} from '@marketplace/entities/route/testing';
import { deliveryAreaTitle } from '@marketplace/entities/delivery-area/model';
import {
  deliveryAreaMother,
  provideDeliveryAreaRepositoryFake,
  DeliveryAreaRepositoryFake,
} from '@marketplace/entities/delivery-area/testing';
import { carrierTitle } from '@marketplace/entities/carrier/model';
import {
  carrierMother,
  provideCarrierRepositoryFake,
  CarrierRepositoryFake,
} from '@marketplace/entities/carrier/testing';
import { storeTitle } from '@marketplace/entities/store/model';
import {
  storeMother,
  provideStoreRepositoryFake,
  StoreRepositoryFake,
} from '@marketplace/entities/store/testing';
import { tillTitle } from '@marketplace/entities/till/model';
import {
  tillMother,
  provideTillRepositoryFake,
  TillRepositoryFake,
} from '@marketplace/entities/till/testing';
import { rentalTitle } from '@marketplace/entities/rental/model';
import {
  rentalMother,
  provideRentalRepositoryFake,
  RentalRepositoryFake,
} from '@marketplace/entities/rental/testing';
import { repairTitle } from '@marketplace/entities/repair/model';
import {
  repairMother,
  provideRepairRepositoryFake,
  RepairRepositoryFake,
} from '@marketplace/entities/repair/testing';
import { routes } from './routes';

describe('routes of records/logistics', () => {
  it('list shipments and open one of them', async () => {
    const one = shipmentMother.build();
    const harness = await openMarket(provideShipmentRepositoryFake());
    TestBed.inject(ShipmentRepositoryFake).setShipments([one]);

    await harness.navigateByUrl('/shipments');
    expect(
      (await screen.findAllByText(shipmentTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/shipments/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: shipmentTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list vehicles and open one of them', async () => {
    const one = vehicleMother.build();
    const harness = await openMarket(provideVehicleRepositoryFake());
    TestBed.inject(VehicleRepositoryFake).setVehicles([one]);

    await harness.navigateByUrl('/vehicles');
    expect(
      (await screen.findAllByText(vehicleTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/vehicles/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: vehicleTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list routes and open one of them', async () => {
    const one = routeMother.build();
    const harness = await openMarket(provideRouteRepositoryFake());
    TestBed.inject(RouteRepositoryFake).setRoutes([one]);

    await harness.navigateByUrl('/routes');
    expect(
      (await screen.findAllByText(routeTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/routes/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: routeTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list delivery-areas and open one of them', async () => {
    const one = deliveryAreaMother.build();
    const harness = await openMarket(provideDeliveryAreaRepositoryFake());
    TestBed.inject(DeliveryAreaRepositoryFake).setDeliveryAreas([one]);

    await harness.navigateByUrl('/delivery-areas');
    expect(
      (await screen.findAllByText(deliveryAreaTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/delivery-areas/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: deliveryAreaTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list carriers and open one of them', async () => {
    const one = carrierMother.build();
    const harness = await openMarket(provideCarrierRepositoryFake());
    TestBed.inject(CarrierRepositoryFake).setCarriers([one]);

    await harness.navigateByUrl('/carriers');
    expect(
      (await screen.findAllByText(carrierTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/carriers/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: carrierTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list stores and open one of them', async () => {
    const one = storeMother.build();
    const harness = await openMarket(provideStoreRepositoryFake());
    TestBed.inject(StoreRepositoryFake).setStores([one]);

    await harness.navigateByUrl('/stores');
    expect(
      (await screen.findAllByText(storeTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/stores/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: storeTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list tills and open one of them', async () => {
    const one = tillMother.build();
    const harness = await openMarket(provideTillRepositoryFake());
    TestBed.inject(TillRepositoryFake).setTills([one]);

    await harness.navigateByUrl('/tills');
    expect((await screen.findAllByText(tillTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/tills/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: tillTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list rentals and open one of them', async () => {
    const one = rentalMother.build();
    const harness = await openMarket(provideRentalRepositoryFake());
    TestBed.inject(RentalRepositoryFake).setRentals([one]);

    await harness.navigateByUrl('/rentals');
    expect(
      (await screen.findAllByText(rentalTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/rentals/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: rentalTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list repairs and open one of them', async () => {
    const one = repairMother.build();
    const harness = await openMarket(provideRepairRepositoryFake());
    TestBed.inject(RepairRepositoryFake).setRepairs([one]);

    await harness.navigateByUrl('/repairs');
    expect(
      (await screen.findAllByText(repairTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/repairs/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: repairTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake(
          'records.logistics.view',
          'records.logistics.manage',
        ),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
