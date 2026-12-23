import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import { BoardsStore } from '@marketplace/projects/boards/data-access';
import {
  BlockedCardsOptions,
  readBlockedCardsOptions,
} from '../blocked-cards-options';

/** Cards that wait for something else. */
@Component({
  selector: 'projects-blocked-cards-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './blocked-cards-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class BlockedCardsWidget {
  private readonly widget = injectWidget<BlockedCardsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BoardsStore);
  protected readonly options = readBlockedCardsOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'createdAt',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
