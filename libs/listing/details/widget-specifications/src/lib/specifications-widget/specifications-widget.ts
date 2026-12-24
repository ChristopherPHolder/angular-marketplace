import { Component, computed, inject } from '@angular/core';
import {
  AttributeValues,
  groupAttributes,
} from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { SpecificationsAccordion } from '../specifications-accordion/specifications-accordion';
import { SpecificationsChecklist } from '../specifications-checklist/specifications-checklist';
import {
  SpecificationsOptions,
  readSpecificationsOptions,
} from '../specifications-options';
import { SpecificationsTable } from '../specifications-table/specifications-table';

const pick = (values: AttributeValues, names: readonly string[]) =>
  Object.fromEntries(
    Object.entries(values).filter(([name]) => names.includes(name)),
  );

/** Everything the seller filled in, in the groups of the market’s catalog. */
@Component({
  selector: 'listing-specifications-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    SpecificationsAccordion,
    SpecificationsChecklist,
    SpecificationsTable,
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
    if (!type) return [];
    const { attributes } = this.options;
    const values = attributes.length
      ? pick(listing.attributes, attributes)
      : listing.attributes;
    return groupAttributes(type, values);
  });
}
