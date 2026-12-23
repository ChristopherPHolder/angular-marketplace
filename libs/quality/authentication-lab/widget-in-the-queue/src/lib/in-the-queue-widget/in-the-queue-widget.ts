import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { AuthenticationLabStore } from '@marketplace/quality/authentication-lab/data-access';
import {
  InTheQueueOptions,
  readInTheQueueOptions,
} from '../in-the-queue-options';

/** Items waiting to be checked for being real. */
@Component({
  selector: 'quality-in-the-queue-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './in-the-queue-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class InTheQueueWidget {
  private readonly widget = injectWidget<InTheQueueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuthenticationLabStore);
  protected readonly options = readInTheQueueOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
