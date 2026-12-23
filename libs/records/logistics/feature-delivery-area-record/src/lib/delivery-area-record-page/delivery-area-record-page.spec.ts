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
import { deliveryAreaTitle } from '@marketplace/entities/delivery-area/model';
import {
  deliveryAreaMother,
  provideDeliveryAreaRepositoryFake,
  DeliveryAreaRepositoryFake,
} from '@marketplace/entities/delivery-area/testing';
import { DeliveryAreaRecordPage } from './delivery-area-record-page';

describe(DeliveryAreaRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = deliveryAreaMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryAreaRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(DeliveryAreaRepositoryFake).setDeliveryAreas([one]);
    TestBed.createComponent(DeliveryAreaRecordPage);

    expect(
      (await screen.findAllByText(deliveryAreaTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
