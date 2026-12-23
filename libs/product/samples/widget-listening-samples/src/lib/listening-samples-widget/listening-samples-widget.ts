import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SamplesStore } from '@marketplace/product/samples/data-access';
import {
  ListeningSamplesOptions,
  readListeningSamplesOptions,
} from '../listening-samples-options';
import { ListeningSamplesTrack } from '../listening-samples-track';

/** A few seconds to hear. */
@Component({
  selector: 'product-listening-samples-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './listening-samples-widget.html',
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !tracks().length))`,
  },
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
