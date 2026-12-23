import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { carrierTitle } from '@marketplace/entities/carrier/model';
import {
  carrierMother,
  provideCarrierRepositoryFake,
  CarrierRepositoryFake,
} from '@marketplace/entities/carrier/testing';
import { CarriersPage } from './carriers-page';

describe(CarriersPage, () => {
  it('shows what there is', async () => {
    const one = carrierMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCarrierRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CarrierRepositoryFake).setCarriers([one]);
    TestBed.createComponent(CarriersPage);

    expect(
      (await screen.findAllByText(carrierTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
