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
import { collectionTitle } from '@marketplace/entities/collection/model';
import {
  collectionMother,
  provideCollectionRepositoryFake,
  CollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { CollectionRecordPage } from './collection-record-page';

describe(CollectionRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = collectionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCollectionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CollectionRepositoryFake).setCollections([one]);
    TestBed.createComponent(CollectionRecordPage);

    expect(
      (await screen.findAllByText(collectionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
