import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { SamplesStore } from '@marketplace/product/samples/data-access';
import {
  ListeningSamplesOptions,
  readListeningSamplesOptions,
} from '../listening-samples-options';
import { ListeningSamplesTrack } from '../listening-samples-track';

/** A few seconds to hear. */
@Component({
  selector: 'product-listening-samples-widget',
  imports: [WidgetFrame],
  templateUrl: './listening-samples-widget.html',
  styles: `
    :host {
      display: block;
    }
    .tracks {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    figure {
      margin: 0;
    }
    figcaption {
      display: flex;
      justify-content: space-between;
      margin-block-start: calc(var(--space) * 2);
      font-weight: 600;
    }
    small {
      color: var(--color-text-muted);
      font-weight: 400;
    }
    audio {
      display: block;
      inline-size: 100%;
    }
  `,
})
export class ListeningSamplesWidget {
  private readonly widget = injectWidget<ListeningSamplesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SamplesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readListeningSamplesOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly tracks = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([title = '', address = '', length = '']): ListeningSamplesTrack => ({
            title,
            address,
            length,
          }),
        )
      : [],
  );
}
