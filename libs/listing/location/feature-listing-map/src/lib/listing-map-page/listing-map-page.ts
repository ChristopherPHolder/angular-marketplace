import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LocationStore } from '@marketplace/listing/location/data-access';
import { ListingMapPageFigures } from '../listing-map-page-figures/listing-map-page-figures';
import { ListingMapPageMainSection } from '../listing-map-page-main-section/listing-map-page-main-section';
import { ListingMapPageSkeleton } from '../listing-map-page-skeleton/listing-map-page-skeleton';

/**
 * Listing map: Where it is, and what is around it. The exact address comes
 * after you agree.
 */
@Component({
  selector: 'listing-listing-map-page',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    ListingMapPageFigures,
    ListingMapPageMainSection,
    ListingMapPageSkeleton,
    MarketLink,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-map-page.html',
  styles: `
    .intro {
      display: grid;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 6);
    }
    h1,
    .intro p {
      margin: 0;
    }
    h1 {
      font-family: var(--font-heading);
      font-size: clamp(1.5rem, 1.2rem + 1.6vw, 2.25rem);
      line-height: 1.15;
    }
    .intro p {
      max-inline-size: 65ch;
      color: var(--color-text-muted);
    }
  `,
})
export class ListingMapPage {
  private readonly query = toSignal(inject(ActivatedRoute).queryParams, {
    requireSync: true,
  });
  /** From the address: `?listingId=demo:12`. */
  protected readonly listingId = computed(
    (): string | undefined => this.query()['listingId'],
  );

  protected readonly listing = inject(LocationStore).listing(this.listingId);
  /** For the widgets around it. */
  protected readonly context = computed(
    (): Readonly<Record<string, string>> => {
      const listingId = this.listingId();
      return listingId ? { listingId } : {};
    },
  );

  constructor() {
    inject(Seo).describe({
      title: 'Listing map',
      description:
        'Where it is, and what is around it. The exact address comes after you agree.',
    });
  }
}
