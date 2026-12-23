import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DrawingsStore } from '@marketplace/product/drawings/data-access';
import {
  MarkedDrawingOptions,
  readMarkedDrawingOptions,
} from '../marked-drawing-options';
import { MarkedDrawingPoint } from '../marked-drawing-point';

/** A sketch with numbers on the parts that matter. */
@Component({
  selector: 'product-marked-drawing-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, MediaImage, TextPipe],
  templateUrl: './marked-drawing-widget.html',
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
    .picture {
      position: relative;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-border);
    }
    .pin {
      position: absolute;
      display: grid;
      place-items: center;
      inline-size: 2rem;
      block-size: 2rem;
      border: 2px solid var(--color-surface);
      border-radius: 50%;
      background: var(--color-primary);
      color: var(--color-on-primary);
      font: 600 0.875rem var(--font-body);
      translate: -50% -50%;
    }
    .beside {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    @container (width >= 44rem) {
      .beside {
        grid-template-columns: 3fr 2fr;
      }
    }
    ol {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding-inline-start: calc(var(--space) * 6);
    }
    li::marker {
      color: var(--color-primary);
      font-weight: 700;
    }
    li span {
      display: block;
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !points().length))`,
  },
})
export class MarkedDrawingWidget {
  private readonly widget = injectWidget<MarkedDrawingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DrawingsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readMarkedDrawingOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly points = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', x = '', y = '', text = '']): MarkedDrawingPoint => ({
            name,
            x: Number(x),
            y: Number(y),
            text,
          }),
        )
      : [],
  );
}
