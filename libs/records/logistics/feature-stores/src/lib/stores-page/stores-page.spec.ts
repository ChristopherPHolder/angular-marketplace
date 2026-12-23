import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { storeTitle } from '@marketplace/entities/store/model';
import {
  storeMother,
  provideStoreRepositoryFake,
  StoreRepositoryFake,
} from '@marketplace/entities/store/testing';
import { StoresPage } from './stores-page';

describe(StoresPage, () => {
  it('shows what there is', async () => {
    const one = storeMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideStoreRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(StoreRepositoryFake).setStores([one]);
    TestBed.createComponent(StoresPage);

    expect(
      (await screen.findAllByText(storeTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
