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
import { shipmentTitle } from '@marketplace/entities/shipment/model';
import {
  shipmentMother,
  provideShipmentRepositoryFake,
  ShipmentRepositoryFake,
} from '@marketplace/entities/shipment/testing';
import { ShipmentRecordPage } from './shipment-record-page';

describe(ShipmentRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = shipmentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideShipmentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ShipmentRepositoryFake).setShipments([one]);
    TestBed.createComponent(ShipmentRecordPage);

    expect(
      (await screen.findAllByText(shipmentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
