import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlacesStore } from '@marketplace/product/places/data-access';
import {
  ServiceAreaOptions,
  readServiceAreaOptions,
} from '../service-area-options';
import { ServiceAreaTag } from '../service-area-tag';

/** The towns the service comes to. */
@Component({
  selector: 'product-service-area-widget',
  imports: [Chip, ChipGroup, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './service-area-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !tags().length))`,
  },
})
export class ServiceAreaWidget {
  private readonly widget = injectWidget<ServiceAreaOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlacesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readServiceAreaOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly tags = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '']): ServiceAreaTag => ({ name }),
        )
      : [],
  );
}
