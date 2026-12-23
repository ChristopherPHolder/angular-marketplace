import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { collectionTitle } from '@marketplace/entities/collection/model';
import {
  collectionMother,
  provideCollectionRepositoryFake,
  CollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { CollectionsPage } from './collections-page';

describe(CollectionsPage, () => {
  it('shows what there is', async () => {
    const one = collectionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCollectionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CollectionRepositoryFake).setCollections([one]);
    TestBed.createComponent(CollectionsPage);

    expect(
      (await screen.findAllByText(collectionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
