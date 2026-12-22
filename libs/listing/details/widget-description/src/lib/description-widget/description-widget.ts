import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { DescriptionExpandable } from '../description-expandable/description-expandable';
import {
  DescriptionOptions,
  readDescriptionOptions,
} from '../description-options';
import { DescriptionPlain } from '../description-plain/description-plain';
import { DescriptionSkeleton } from '../description-skeleton/description-skeleton';
import { DescriptionTabs } from '../description-tabs/description-tabs';

/** What the seller wrote about it, in their own words. */
@Component({
  selector: 'listing-description-widget',
  imports: [
    DescriptionExpandable,
    DescriptionPlain,
    DescriptionSkeleton,
    DescriptionTabs,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './description-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !listing.value().description))`,
  },
})
export class DescriptionWidget {
  private readonly widget = injectWidget<DescriptionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DetailsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'plain';
  protected readonly options = readDescriptionOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
}
