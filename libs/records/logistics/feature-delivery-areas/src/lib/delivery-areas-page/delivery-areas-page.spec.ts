import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { deliveryAreaTitle } from '@marketplace/entities/delivery-area/model';
import {
  deliveryAreaMother,
  provideDeliveryAreaRepositoryFake,
  DeliveryAreaRepositoryFake,
} from '@marketplace/entities/delivery-area/testing';
import { DeliveryAreasPage } from './delivery-areas-page';

describe(DeliveryAreasPage, () => {
  it('shows what there is', async () => {
    const one = deliveryAreaMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryAreaRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(DeliveryAreaRepositoryFake).setDeliveryAreas([one]);
    TestBed.createComponent(DeliveryAreasPage);

    expect(
      (await screen.findAllByText(deliveryAreaTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
