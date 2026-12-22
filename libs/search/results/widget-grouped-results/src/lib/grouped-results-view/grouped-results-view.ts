import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { groupBy } from '@marketplace/toolkit/collections';

/** A shelf for each category, with the way to all of it. */
@Component({
  selector: 'search-grouped-results-view',
  imports: [Link, ListingMinimalCard, MarketLink, TextPipe],
  template: `@for (group of groups(); track group.id) {
    <section>
      <header>
        <h3>{{ group.first.categoryName | text }}</h3>
        <a
          dsLink
          [coreMarketLink]="'discovery/categories/category/' + group.id"
          >{{ 'See all' | text }}</a
        >
      </header>
      <ul>
        @for (listing of group.items; track listing.id) {
          <li>
            <entity-listing-minimal-card
              [listing]="listing"
              [link]="'listing/details/' + listing.id"
            />
          </li>
        }
      </ul>
    </section>
  }`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    section {
      margin-block-end: calc(var(--space) * 8);
    }
    h3 {
      margin: 0;
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      margin-block-end: calc(var(--space) * 3);
    }
    ul {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: min(42%, 13rem);
      gap: calc(var(--space) * 4);
      overflow-x: auto;
      scroll-snap-type: x proximity;
    }
    li {
      scroll-snap-align: start;
    }
  `,
})
export class GroupedResultsView {
  readonly listings = input.required<readonly Listing[]>();

  protected readonly groups = computed(() =>
    [...groupBy(this.listings(), ({ categoryId }) => categoryId)].map(
      ([id, items]) => ({ id, items, first: items[0] }),
    ),
  );
}
