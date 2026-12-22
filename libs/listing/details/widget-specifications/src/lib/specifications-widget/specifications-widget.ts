import { Component, computed, inject } from '@angular/core';
import { groupAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { SpecificationsAccordion } from '../specifications-accordion/specifications-accordion';
import { SpecificationsGrouped } from '../specifications-grouped/specifications-grouped';
import { SpecificationsHighlights } from '../specifications-highlights/specifications-highlights';
import {
  SpecificationsOptions,
  readSpecificationsOptions,
} from '../specifications-options';
import { SpecificationsSkeleton } from '../specifications-skeleton/specifications-skeleton';
import { SpecificationsTable } from '../specifications-table/specifications-table';
import { SpecificationsTabs } from '../specifications-tabs/specifications-tabs';

/** Everything the seller filled in, in the groups of the market’s catalog. */
@Component({
  selector: 'listing-specifications-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    SpecificationsAccordion,
    SpecificationsGrouped,
    SpecificationsHighlights,
    SpecificationsSkeleton,
    SpecificationsTable,
    SpecificationsTabs,
    TextPipe,
  ],
  templateUrl: './specifications-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem var(--font-heading);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !groups().length))`,
  },
})
export class SpecificationsWidget {
  private readonly widget = injectWidget<SpecificationsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DetailsStore);
  private readonly market = inject(MarketStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'table';
  protected readonly options = readSpecificationsOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly groups = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const type = listing && this.market.configuration().catalog[listing.type];
    return type ? groupAttributes(type, listing.attributes) : [];
  });
}
