import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { PlacesStore } from '@marketplace/product/places/data-access';
import {
  ServiceAreaOptions,
  readServiceAreaOptions,
} from '../service-area-options';
import { ServiceAreaTag } from '../service-area-tag';

/** The towns the service comes to. */
@Component({
  selector: 'product-service-area-widget',
  imports: [Chip, ChipGroup, TextPipe, WidgetFrame],
  templateUrl: './service-area-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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
