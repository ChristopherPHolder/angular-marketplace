import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AssetRow } from '@marketplace/entities/asset/ui';
import { AssetReturnsStore } from '@marketplace/rentals/asset-returns/data-access';
import {
  CleaningQueueOptions,
  readCleaningQueueOptions,
} from '../cleaning-queue-options';

/** Assets that came back and wait in the workshop. */
@Component({
  selector: 'rentals-cleaning-queue-widget',
  imports: [
    Arrangement,
    AssetRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './cleaning-queue-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((assets.hasValue() && !assets.value().items.length))`,
  },
})
export class CleaningQueueWidget {
  private readonly widget = injectWidget<CleaningQueueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AssetReturnsStore);
  protected readonly options = readCleaningQueueOptions(this.widget.options);
  protected readonly assets = this.store.assets(() => ({
    sort: 'name',
    filters: { status: 'workshop' },
    pageSize: this.options.count,
  }));
}
