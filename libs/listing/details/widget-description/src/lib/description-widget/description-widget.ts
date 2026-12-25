import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import {
  DescriptionOptions,
  readDescriptionOptions,
} from '../description-options';
import { DescriptionView } from '../description-view/description-view';

/** What the seller wrote about it, in their own words. */
@Component({
  selector: 'listing-description-widget',
  imports: [DescriptionView, WidgetFrame],
  templateUrl: './description-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class DescriptionWidget {
  private readonly widget = injectWidget<DescriptionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DetailsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readDescriptionOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
}
