import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ListingType } from '@marketplace/core/configuration/util';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideUploadsFake } from '@marketplace/core/media/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Category } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';

/** What this market asks about a bike. */
export const BIKE: ListingType = {
  label: 'Bike',
  attributes: [
    { name: 'gears', label: 'Gears', type: 'number', required: true },
    {
      name: 'brakes',
      label: 'Brakes',
      type: 'single-choice',
      options: ['Rim', 'Disc'],
    },
  ],
};

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface EditorSeed {
  readonly listings?: readonly Listing[];
  readonly categories?: readonly Category[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideEditorFakes({ listings: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ListingRepositoryFake).refuse(500)`.
 */
export function provideEditorFakes(
  seed: EditorSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({
      market: 'wheels',
      name: 'Wheels',
      catalog: { bike: BIKE },
    }),
    provideBrowserStorageFake(),
    provideUploadsFake(),
    provideFieldRegistryFake(),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['selling.editor.view', 'selling.editor.manage'],
    }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideListingRepositoryFake(),
    provideCategoryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ListingRepositoryFake).setListings(
        seed.listings ?? listingMother.list(5),
      );
      inject(CategoryRepositoryFake).setCategories(
        seed.categories ?? [
          categoryMother.build({
            id: 'demo:1',
            name: 'Town bikes',
            types: ['bike'],
            parentId: undefined,
            parentName: undefined,
          }),
          categoryMother.build({
            id: 'demo:2',
            name: 'Road bikes',
            types: ['bike'],
            parentId: undefined,
            parentName: undefined,
          }),
        ],
      );
    }),
  ]);
}
