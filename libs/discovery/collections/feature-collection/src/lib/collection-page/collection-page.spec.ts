import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideCollectionsFakes } from '@marketplace/discovery/collections/testing';
import { collectionMother } from '@marketplace/entities/collection/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { CollectionPage } from './collection-page';

const create = (id: string, name: string, listingIds: readonly string[]) =>
  collectionMother.build({ id, name, listingIds, status: 'published' });
const collections = [
  create('demo:1', 'For the rain', ['demo:3', 'demo:1']),
  create('demo:2', 'For the sun', ['demo:9']),
];
const listings = [
  listingMother.build({ id: 'demo:1', title: 'Umbrella' }),
  listingMother.build({ id: 'demo:2', title: 'Sunhat' }),
  listingMother.build({ id: 'demo:3', title: 'Raincoat' }),
];

describe(CollectionPage, () => {
  it('shows its own listings, in the order somebody gave them', async () => {
    await openPage('demo:1');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'For the rain' }),
    ).toBeInstanceOf(HTMLElement);
    await screen.findByRole('heading', { name: '2 listings' });
    expect(
      screen
        .getAllByRole('link', { name: /Raincoat|Umbrella|Sunhat/ })
        .map(({ textContent }) => textContent?.trim()),
    ).toEqual(['Raincoat', 'Umbrella']);
  });

  it('says so when everything in it was sold', async () => {
    await openPage('demo:2');

    expect(await screen.findByText('Everything in it is gone')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('leads to other collections, but not to itself', async () => {
    await openPage('demo:1');

    expect(
      await screen.findByRole('link', { name: 'For the sun' }),
    ).toHaveProperty(
      'pathname',
      '/wheels/discovery/collections/collection/demo:2',
    );
    expect(screen.queryByRole('link', { name: 'For the rain' })).toBeNull();
  });

  async function openPage(id: string) {
    TestBed.configureTestingModule({
      providers: [
        provideCollectionsFakes({ collections, listings }),
        provideActionsFake(),
        provideRouter([{ path: 'collection/:id', component: CollectionPage }]),
      ],
    });
    await RouterTestingHarness.create(`/collection/${id}`);
  }
});
