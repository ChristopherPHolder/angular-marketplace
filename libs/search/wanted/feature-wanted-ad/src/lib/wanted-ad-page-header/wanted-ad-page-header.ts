import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingHeader } from '@marketplace/entities/listing/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'search-wanted-ad-page-header',
  imports: [Icon, ListingHeader, MarketLink, TextPipe],
  template: `<a class="back" coreMarketLink="search/wanted">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'Wanted ads' | text }}
    </a>
    <div class="top">
      <entity-listing-header [listing]="listing()" />
      <div class="actions"><ng-content /></div>
    </div>`,
  styles: `
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .top,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .top {
      justify-content: space-between;
    }
    /* It measures itself, so it has no width of its own to give. */
    entity-listing-header {
      flex: 1 1 100%;
      min-inline-size: 0;
    }
  `,
})
export class WantedAdPageHeader {
  readonly listing = input.required<Listing>();
}
