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
import { storagePlaceTitle } from '@marketplace/entities/storage-place/model';
import {
  storagePlaceMother,
  provideStoragePlaceRepositoryFake,
  StoragePlaceRepositoryFake,
} from '@marketplace/entities/storage-place/testing';
import { StoragePlaceRecordPage } from './storage-place-record-page';

describe(StoragePlaceRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = storagePlaceMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideStoragePlaceRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(StoragePlaceRepositoryFake).setStoragePlaces([one]);
    TestBed.createComponent(StoragePlaceRecordPage);

    expect(
      (await screen.findAllByText(storagePlaceTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
