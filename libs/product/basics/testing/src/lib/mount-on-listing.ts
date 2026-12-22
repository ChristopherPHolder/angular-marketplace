import { EnvironmentProviders, Provider, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, Routes, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AttributeDefinition,
  ConfigurationLayer,
  Options,
} from '@marketplace/core/configuration/util';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { wordsOf } from './words-of';

const MARKET = 'things';
const ID = 'demo:1';

/** One listing, and who looks at it. Say only what the test is about. */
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
  /** What this browser knows already, such as `{ avoids: ['Nuts'] }`. */
  readonly remembers?: Readonly<Record<string, unknown>>;
  readonly providers?: readonly (Provider | EnvironmentProviders)[];
}

/** Draws a widget beside it, and gives back what a test asks for after that. */
export function mountOnListing(
  widget: Type<unknown>,
  setup: OnListingSetup = {},
) {
  const { design, options = {}, label, nowhere = false } = setup;
  const known = setUp(
    setup,
    [{ path: '**', children: [] }],
    provideWidget({
      design,
      options,
      label,
      context: nowhere ? {} : { listingId: ID },
    }),
  );
  const host = TestBed.createComponent(widget).nativeElement as HTMLElement;
  return { ...known, host, read: () => wordsOf(host) };
}

/** Opens a page that has the id of the listing in its address. */
export async function openOnListing(
  page: Type<unknown>,
  { query = '', ...setup }: OnListingSetup & { readonly query?: string },
) {
  const known = setUp(
    setup,
    [
      { path: 'page/:id', component: page },
      { path: '**', children: [] },
    ],
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged this page, so it shows only its own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
  );
  const { routeNativeElement: host } = await RouterTestingHarness.create(
    `/page/${ID}${query}`,
  );
  if (!host) throw new Error('This page did not open');
  return {
    ...known,
    host,
    read: () => wordsOf(host),
    /** Where people are now, with everything they asked for. */
    address: () => TestBed.inject(Router).url,
  };
}

function setUp(
  {
    says = {},
    fields = {},
    listing = {},
    market = {},
    refusal,
    remembers = {},
    providers = [],
  }: OnListingSetup,
  routes: Routes,
  ...others: readonly (Provider | EnvironmentProviders)[]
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
        { market: MARKET, catalog: { thing: { label: 'Thing', attributes } } },
        market,
      ),
      provideListingRepositoryFake(),
      provideBrowserStorageFake(),
      provideFieldRegistryFake(),
      provideRouter(routes),
      ...others,
      ...providers,
    ],
  });
  const repository = TestBed.inject(ListingRepositoryFake);
  repository.setListings([
    listingMother.build({
      type: 'thing',
      ...listing,
      id: ID,
      attributes: says,
    }),
  ]);
  repository.refuse(refusal);
  const storage = TestBed.inject(BrowserStorageFake);
  for (const [name, value] of Object.entries(remembers)) {
    storage.set(`${name}:${MARKET}`, value);
  }
  return {
    repository,
    /** What this browser keeps from now on. */
    recall: (name: string) => storage.get(`${name}:${MARKET}`),
  };
}
