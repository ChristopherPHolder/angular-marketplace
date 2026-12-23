import { Component, inject } from '@angular/core';
import { MediaIntakeStore } from '@marketplace/catalog-ops/media-intake/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MediaAssetCard } from '@marketplace/entities/media-asset/ui';
import {
  LowResolutionOptions,
  readLowResolutionOptions,
} from '../low-resolution-options';

/** Files that are too small or broken. */
@Component({
  selector: 'catalog-ops-low-resolution-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MediaAssetCard,
    TextPipe,
  ],
  templateUrl: './low-resolution-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((mediaAssets.hasValue() && !mediaAssets.value().items.length))`,
  },
})
export class LowResolutionWidget {
  private readonly widget = injectWidget<LowResolutionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MediaIntakeStore);
  protected readonly options = readLowResolutionOptions(this.widget.options);
  protected readonly mediaAssets = this.store.list(() => ({
    sort: '-uploadedAt',
    filters: { status: 'rejected' },
    pageSize: this.options.count,
  }));
}
