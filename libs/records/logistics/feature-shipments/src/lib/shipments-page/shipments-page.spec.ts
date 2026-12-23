import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { shipmentTitle } from '@marketplace/entities/shipment/model';
import {
  shipmentMother,
  provideShipmentRepositoryFake,
  ShipmentRepositoryFake,
} from '@marketplace/entities/shipment/testing';
import { ShipmentsPage } from './shipments-page';

describe(ShipmentsPage, () => {
  it('shows what there is', async () => {
    const one = shipmentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideShipmentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ShipmentRepositoryFake).setShipments([one]);
    TestBed.createComponent(ShipmentsPage);

    expect(
      (await screen.findAllByText(shipmentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
