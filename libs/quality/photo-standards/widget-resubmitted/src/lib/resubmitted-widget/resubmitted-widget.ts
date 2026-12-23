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
  ResubmittedOptions,
  readResubmittedOptions,
} from '../resubmitted-options';

/** Pictures sent again and still being processed. */
@Component({
  selector: 'quality-resubmitted-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MediaAssetCard,
    TextPipe,
  ],
  templateUrl: './resubmitted-widget.html',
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
export class ResubmittedWidget {
  private readonly widget = injectWidget<ResubmittedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PhotoStandardsStore);
  protected readonly options = readResubmittedOptions(this.widget.options);
  protected readonly mediaAssets = this.store.list(() => ({
    sort: '-uploadedAt',
    filters: { status: 'processing' },
    pageSize: this.options.count,
  }));
}
