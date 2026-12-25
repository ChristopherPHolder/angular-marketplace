import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { PlacesStore } from '@marketplace/product/places/data-access';
import { RouteMapOptions, readRouteMapOptions } from '../route-map-options';
import { RouteMapStep } from '../route-map-step';

/** How to get there, stop by stop. */
@Component({
  selector: 'product-route-map-widget',
  imports: [TextPipe, Timeline, TimelineItem, WidgetFrame],
  templateUrl: './route-map-widget.html',
  styles: `
    :host {
      display: block;
    }
    b {
      color: var(--color-primary);
      font-size: 0.875rem;
    }
  `,
})
export class RouteMapWidget {
  private readonly widget = injectWidget<RouteMapOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PlacesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readRouteMapOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly steps = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([title = '', text = '']): RouteMapStep => ({ title, text }),
        )
      : [],
  );
}
