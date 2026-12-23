import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { storagePlaceTitle } from '@marketplace/entities/storage-place/model';
import {
  storagePlaceMother,
  provideStoragePlaceRepositoryFake,
  StoragePlaceRepositoryFake,
} from '@marketplace/entities/storage-place/testing';
import { StoragePlacesPage } from './storage-places-page';

describe(StoragePlacesPage, () => {
  it('shows what there is', async () => {
    const one = storagePlaceMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideStoragePlaceRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(StoragePlaceRepositoryFake).setStoragePlaces([one]);
    TestBed.createComponent(StoragePlacesPage);

    expect(
      (await screen.findAllByText(storagePlaceTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
