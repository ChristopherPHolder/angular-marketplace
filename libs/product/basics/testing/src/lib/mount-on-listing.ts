import { EnvironmentProviders, Provider, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AttributeDefinition,
  ConfigurationLayer,
  Options,
} from '@marketplace/core/configuration/util';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';

/** A widget on the page of one listing. Say only what the test is about. */
export interface OnListingSetup {
  /** What the seller said. */
  readonly says?: Options;
  /** What the market asks. A text field with its name as label, unless it says more. */
  readonly fields?: Readonly<Record<string, Partial<AttributeDefinition>>>;
  readonly options?: Options;
  readonly design?: string;
  readonly label?: string;
  /** Everything else about the listing. */
  readonly listing?: Partial<Listing>;
  readonly market?: ConfigurationLayer;
  /** A page that isn't about a listing. */
  readonly nowhere?: boolean;
  /** The status the listing is refused with. */
  readonly refusal?: number;
  readonly providers?: readonly (Provider | EnvironmentProviders)[];
}

/** Draws it, and gives back what a test asks for after that. */
export function mountOnListing(
  widget: Type<unknown>,
  {
    says = {},
    fields = {},
    options = {},
    design,
    label,
    listing = {},
    market = {},
    nowhere = false,
    refusal,
    providers = [],
  }: OnListingSetup = {},
) {
  const attributes = Object.keys({ ...says, ...fields }).map(
    (name): AttributeDefinition => ({
      name,
      label: name,
      type: 'text',
      ...fields[name],
    }),
  );
  TestBed.configureTestingModule({
    providers: [
      provideMarket(
        { catalog: { thing: { label: 'Thing', attributes } } },
        market,
      ),
      provideListingRepositoryFake(),
      provideRouter([{ path: '**', children: [] }]),
      provideWidget({
        design,
        options,
        label,
        context: nowhere ? {} : { listingId: 'demo:1' },
      }),
      ...providers,
    ],
  });
  const repository = TestBed.inject(ListingRepositoryFake);
  repository.setListings([
    listingMother.build({
      type: 'thing',
      ...listing,
      id: 'demo:1',
      attributes: says,
    }),
  ]);
  repository.refuse(refusal);
  const fixture = TestBed.createComponent(widget);
  const host = fixture.nativeElement as HTMLElement;
  return {
    host,
    repository,
    /** Everything it says, without the spaces between the elements. */
    read: () => host.textContent.replace(/\s+/g, ' ').trim(),
  };
}
