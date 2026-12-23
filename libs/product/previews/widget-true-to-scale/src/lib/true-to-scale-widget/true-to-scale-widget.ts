import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PreviewsStore } from '@marketplace/product/previews/data-access';
import {
  TrueToScaleOptions,
  readTrueToScaleOptions,
} from '../true-to-scale-options';
import { TrueToScaleThing } from '../true-to-scale-thing';

const KNOWN = { name: 'A chair', width: 45, height: 90 };

/** Its size beside something everybody knows. */
@Component({
  selector: 'product-true-to-scale-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './true-to-scale-widget.html',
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
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .floor {
      display: flex;
      align-items: end;
      gap: calc(var(--space) * 5);
      min-block-size: 210px;
      padding-inline: calc(var(--space) * 4);
      overflow-x: auto;
      border-block-end: 2px solid var(--color-text-muted);
    }
    .thing {
      flex: none;
      border: 2px solid var(--color-primary);
      border-radius: 4px;
      background: color-mix(in srgb, var(--color-primary) 15%, transparent);
    }
    .known {
      flex: none;
      border-radius: 99px 99px 4px 4px;
      background: var(--color-border);
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2) calc(var(--space) * 6);
      margin-block-start: calc(var(--space) * 3);
    }
    .muted {
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !things().length))`,
  },
})
export class TrueToScaleWidget {
  private readonly widget = injectWidget<TrueToScaleOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PreviewsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readTrueToScaleOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly things = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', width = '', height = '']): TrueToScaleThing => ({
            name,
            width: Number(width),
            height: Number(height),
          }),
        )
      : [],
  );
  protected readonly known = KNOWN;
  /** Pixels for a centimetre, so that the tallest one just fits. */
  protected readonly scale = computed(
    () =>
      200 /
      Math.max(KNOWN.height, ...this.things().map(({ height }) => height)),
  );
}
