import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MediaAssetRow } from '@marketplace/entities/media-asset/ui';
import { VisualStore } from '@marketplace/merchandising/visual/data-access';
import {
  SpotsMissingOptions,
  readSpotsMissingOptions,
} from '../spots-missing-options';

/** Pictures that are still being prepared. */
@Component({
  selector: 'merchandising-spots-missing-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, MediaAssetRow, TextPipe],
  templateUrl: './spots-missing-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((mediaAssets.hasValue() && !mediaAssets.value().items.length))`,
  },
})
export class SpotsMissingWidget {
  private readonly widget = injectWidget<SpotsMissingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VisualStore);
  protected readonly options = readSpotsMissingOptions(this.widget.options);
  protected readonly mediaAssets = this.store.list(() => ({
    sort: 'uploadedAt',
    filters: { status: 'processing' },
    pageSize: this.options.count,
  }));
}
