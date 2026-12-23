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
import { carrierTitle } from '@marketplace/entities/carrier/model';
import {
  carrierMother,
  provideCarrierRepositoryFake,
  CarrierRepositoryFake,
} from '@marketplace/entities/carrier/testing';
import { CarrierRecordPage } from './carrier-record-page';

describe(CarrierRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = carrierMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCarrierRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CarrierRepositoryFake).setCarriers([one]);
    TestBed.createComponent(CarrierRecordPage);

    expect(
      (await screen.findAllByText(carrierTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
