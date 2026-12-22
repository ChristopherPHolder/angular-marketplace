import { Component, computed, inject } from '@angular/core';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { mountOnListing, openOnListing } from './mount-on-listing';

describe(mountOnListing, () => {
  it('puts a widget on the page of a listing that says something', async () => {
    const { read } = mountOnListing(Teller, {
      says: { mood: 'Calm' },
      listing: { title: 'Old boat' },
      design: 'loud',
    });

    await expect.poll(read).toBe('loud Old boat {"mood":"Calm"}');
  });

  it('can refuse, and change its mind', async () => {
    const { read, repository } = mountOnListing(Teller, { refusal: 503 });
    await expect.poll(read).toBe('failed');

    repository.refuse(undefined);

    expect(repository.getListings()).toHaveLength(1);
  });
});

describe(openOnListing, () => {
  it('opens a page with the id of the listing and what was asked', async () => {
    const { read, address } = await openOnListing(Page, {
      query: '?year=2024',
    });

    expect(read()).toBe('page of demo:1');
    expect(address()).toBe('/page/demo:1?year=2024');
  });
});

@Component({ selector: 'product-page', template: 'page of {{ id() }}' })
class Page {
  protected readonly id = injectRouteId();
}

@Component({ selector: 'product-teller', template: '{{ words() }}' })
class Teller {
  private readonly widget = injectWidget();
  private readonly listing = inject(ListingLoader).one(
    () => this.widget.context['listingId'],
  );
  protected readonly words = computed(() => {
    if (this.listing.error()) return 'failed';
    const { title, attributes } = this.listing.value() ?? {};
    return `${this.widget.design} ${title} ${JSON.stringify(attributes)}`;
  });
}
