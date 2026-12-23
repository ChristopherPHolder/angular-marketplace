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
import { storeTitle } from '@marketplace/entities/store/model';
import {
  storeMother,
  provideStoreRepositoryFake,
  StoreRepositoryFake,
} from '@marketplace/entities/store/testing';
import { StoreRecordPage } from './store-record-page';

describe(StoreRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = storeMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideStoreRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(StoreRepositoryFake).setStores([one]);
    TestBed.createComponent(StoreRecordPage);

    expect(
      (await screen.findAllByText(storeTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
