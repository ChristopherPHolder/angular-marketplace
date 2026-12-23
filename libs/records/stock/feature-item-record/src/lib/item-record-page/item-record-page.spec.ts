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
import { itemTitle } from '@marketplace/entities/item/model';
import {
  itemMother,
  provideItemRepositoryFake,
  ItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { ItemRecordPage } from './item-record-page';

describe(ItemRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = itemMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideItemRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ItemRepositoryFake).setItems([one]);
    TestBed.createComponent(ItemRecordPage);

    expect((await screen.findAllByText(itemTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
