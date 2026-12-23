import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MediaAssetCard } from '@marketplace/entities/media-asset/ui';
import { PhotoStandardsStore } from '@marketplace/quality/photo-standards/data-access';
import {
  FailingPhotosOptions,
  readFailingPhotosOptions,
} from '../failing-photos-options';

/** Pictures that were rejected. */
@Component({
  selector: 'quality-failing-photos-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MediaAssetCard,
    TextPipe,
  ],
  templateUrl: './failing-photos-widget.html',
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
export class FailingPhotosWidget {
  private readonly widget = injectWidget<FailingPhotosOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PhotoStandardsStore);
  protected readonly options = readFailingPhotosOptions(this.widget.options);
  protected readonly mediaAssets = this.store.list(() => ({
    sort: '-uploadedAt',
    filters: { status: 'rejected' },
    pageSize: this.options.count,
  }));
}
