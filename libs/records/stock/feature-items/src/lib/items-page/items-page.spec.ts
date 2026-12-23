import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  itemMother,
  provideItemRepositoryFake,
  ItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { ItemsPage } from './items-page';

describe(ItemsPage, () => {
  it('shows what there is', async () => {
    const one = itemMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideItemRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ItemRepositoryFake).setItems([one]);
    TestBed.createComponent(ItemsPage);

    expect((await screen.findAllByText(itemTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
